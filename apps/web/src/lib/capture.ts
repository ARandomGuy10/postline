import { useCallback, useEffect, useRef, useState } from "react";
import { CAPTURE_PHOTO_MAX_CHARS, CAPTURE_PHOTO_MAX_SIDE } from "@postline/shared";

/**
 * Shrinks a photo in the browser to a JPEG data URL small enough to keep with
 * the idea (CAPTURE_PHOTO_MAX_CHARS). Tries smaller sizes and lower quality
 * until it fits, so a 12 MP phone photo becomes ~150 KB before it leaves the phone.
 */
export async function shrinkPhoto(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  try {
    for (const [side, quality] of [[CAPTURE_PHOTO_MAX_SIDE, 0.82], [CAPTURE_PHOTO_MAX_SIDE, 0.65], [960, 0.65], [720, 0.6]] as const) {
      const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const url = canvas.toDataURL("image/jpeg", quality);
      if (url.length <= CAPTURE_PHOTO_MAX_CHARS) return url;
    }
  } finally {
    bitmap.close();
  }
  throw new Error("That photo is too big even after shrinking. Try a screenshot of it");
}

// The browser's own speech-to-text (Chrome, Edge, Safari, Android). Only the
// words come back; no audio is kept or sent to Postline.
interface SpeechResultList { length: number; [i: number]: { isFinal: boolean; 0: { transcript: string } } }
interface Recognition {
  lang: string; continuous: boolean; interimResults: boolean;
  start(): void; stop(): void; abort(): void;
  onresult: ((e: { resultIndex: number; results: SpeechResultList }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}
type RecognitionCtor = new () => Recognition;

const Ctor = (): RecognitionCtor | undefined =>
  typeof window === "undefined" ? undefined : ((window as unknown as Record<string, RecognitionCtor | undefined>).SpeechRecognition ?? (window as unknown as Record<string, RecognitionCtor | undefined>).webkitSpeechRecognition);

/**
 * Hold to talk: start() while the button is held, stop() on release. Words
 * stream in as `live` while talking; each finished phrase goes to onWords.
 */
export function useHoldToTalk(onWords: (text: string) => void) {
  const supported = !!Ctor();
  const [listening, setListening] = useState(false);
  const [live, setLive] = useState("");
  const [error, setError] = useState<string | null>(null);
  const rec = useRef<Recognition | null>(null);
  const words = useRef(onWords);
  words.current = onWords;

  const stop = useCallback(() => rec.current?.stop(), []);
  const start = useCallback(() => {
    const C = Ctor();
    if (!C || rec.current) return;
    const r = new C();
    r.lang = navigator.language || "en-US";
    r.continuous = true;
    r.interimResults = true;
    r.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i]!;
        if (res.isFinal) words.current(res[0].transcript.trim());
        else interim += res[0].transcript;
      }
      setLive(interim.trim());
    };
    r.onerror = (e) => setError(e.error === "not-allowed" ? "Allow the microphone for this site to talk" : e.error === "no-speech" ? "Didn't hear anything. Hold and talk" : "Couldn't listen. Try again or type it");
    r.onend = () => { rec.current = null; setListening(false); setLive(""); };
    rec.current = r;
    setError(null);
    setListening(true);
    r.start();
  }, []);

  useEffect(() => () => rec.current?.abort(), []);
  return { supported, listening, live, error, start, stop };
}
