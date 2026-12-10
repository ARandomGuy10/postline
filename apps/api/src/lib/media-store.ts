import type { Env } from "../env";

// Where media bytes live. Only this file knows it's R2, so a hosted version can
// swap in another object store (like a Java interface with one implementation).
// Every call here is billable on R2 except delete, so callers reserve usage first
// (db/media.ts); nothing here lists the bucket, which would cost Class A calls.

export interface StoredFile { body: ReadableStream; size: number; mime: string; range?: { offset: number; length: number } }
export interface ByteRange { offset: number; length?: number }

export interface MediaStore {
  /** One Class A call. `size` must be exact: R2 needs the length up front for a stream. */
  put(key: string, body: ReadableStream | ArrayBuffer, size: number, mime: string): Promise<void>;
  /** One Class B call. A range reads part of the file (video players ask for parts). */
  get(key: string, range?: ByteRange): Promise<StoredFile | null>;
  /** Free. */
  delete(key: string): Promise<void>;
}

export function r2Store(bucket: R2Bucket): MediaStore {
  return {
    async put(key, body, size, mime) {
      let data: ReadableStream | ArrayBuffer = body;
      if (body instanceof ReadableStream) {
        // A stream whose length R2 can trust; it errors if the sender lied about the size.
        const fixed = new FixedLengthStream(size);
        void body.pipeTo(fixed.writable).catch(() => undefined);
        data = fixed.readable;
      }
      await bucket.put(key, data, { httpMetadata: { contentType: mime } });
    },
    async get(key, range) {
      const obj = await bucket.get(key, range ? { range } : undefined);
      if (!obj) return null;
      const r = obj.range as { offset?: number; length?: number } | undefined;
      return {
        body: obj.body,
        size: obj.size,
        mime: obj.httpMetadata?.contentType ?? "application/octet-stream",
        ...(range ? { range: { offset: r?.offset ?? range.offset, length: r?.length ?? obj.size - range.offset } } : {}),
      };
    },
    async delete(key) {
      await bucket.delete(key);
    },
  };
}

/** null when the Worker has no bucket bound: media is off and uploads are refused. */
export const mediaStoreFor = (env: Env): MediaStore | null => (env.MEDIA ? r2Store(env.MEDIA) : null);
