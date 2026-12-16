import { useEffect, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button, toast, WallpaperTiles, type WallTile } from "./ui";
import { api } from "../lib/api";
import { prepareWallpaper } from "../lib/wallpaper";
import { setAppearance, WALLPAPERS, wallpaperUrl, type Appearance, type Wallpaper } from "../lib/theme";

/**
 * The wallpaper picker in Settings > Appearance: the built-in photos, Upload your own and None.
 * An upload is shrunk in the browser and kept in D1 for the workspace (no R2), so every device
 * that picks "Upload your own" gets the same picture.
 */
export function WallpaperPicker({ a }: { a: Appearance }) {
  const qc = useQueryClient();
  const file = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const info = useQuery({ queryKey: ["wallpaper"], queryFn: api.wallpaperInfo, staleTime: 60_000 });
  const saved = info.data?.wallpaper ?? null;
  // Another device replaced the upload: follow the workspace's current one.
  useEffect(() => {
    if (a.wallpaper === "upload" && saved && saved.v !== a.upload?.v) setAppearance({ upload: saved });
  }, [a.wallpaper, a.upload?.v, saved]);

  const tiles: WallTile<Wallpaper>[] = [
    ...WALLPAPERS.map((w) => ({ id: w.id, label: w.label, src: wallpaperUrl(w.id, null, true) })),
    { id: "upload", label: saved ? "Your own" : "Upload your own", src: saved ? wallpaperUrl("upload", saved) : undefined, icon: "upload" },
    { id: "none", label: "None", icon: "x" },
  ];

  const pick = (id: Wallpaper) => {
    if (id !== "upload") return setAppearance({ wallpaper: id });
    if (saved) return setAppearance({ wallpaper: "upload", upload: saved });
    file.current?.click();
  };

  const upload = async (f: File | undefined) => {
    if (!f) return;
    setBusy(true);
    try {
      const { photo, hue } = await prepareWallpaper(f);
      const { wallpaper } = await api.putWallpaper({ photo, hue });
      qc.setQueryData(["wallpaper"], { wallpaper });
      setAppearance({ wallpaper: "upload", upload: wallpaper });
      toast("Wallpaper saved");
    } catch (e) {
      toast((e as Error).message || "Couldn't save that picture", { error: true });
    } finally {
      setBusy(false);
      if (file.current) file.current.value = "";
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      await api.deleteWallpaper();
      qc.setQueryData(["wallpaper"], { wallpaper: null });
      setAppearance({ wallpaper: "darkroom", upload: null });
      toast("Your wallpaper is removed");
    } catch (e) {
      toast((e as Error).message, { error: true });
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <WallpaperTiles label="Wallpaper" value={a.wallpaper} options={tiles} onChange={pick} />
      <input ref={file} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => void upload(e.target.files?.[0])} />
      {(a.wallpaper === "upload" || busy) && (
        <div className="pl-look__upload">
          {busy ? <span>Saving your picture</span> : <span>Kept with your workspace, about 1 MB at most</span>}
          <Button size="sm" icon="upload" disabled={busy} onClick={() => file.current?.click()}>Replace</Button>
          {saved && <Button size="sm" variant="ghost" disabled={busy} onClick={() => void remove()}>Remove</Button>}
        </div>
      )}
    </>
  );
}
