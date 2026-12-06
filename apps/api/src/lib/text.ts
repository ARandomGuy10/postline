import { z } from "zod";
import { ApiError } from "./errors";

/** Strips HTML tags and control characters; routine text is untrusted. */
export function plain(s: string): string {
  return (
    s
      .replace(/<[^>]*>/g, "")
      // eslint-disable-next-line no-control-regex
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
      .trim()
  );
}

/** A string field with HTML stripped and a length cap applied after stripping. */
export const plainText = (max: number) => z.string().max(max * 4).transform(plain).pipe(z.string().max(max));

export function parse<T extends z.ZodType>(schema: T, data: unknown): z.infer<T> {
  const r = schema.safeParse(data);
  if (!r.success) throw new ApiError(400, "invalid_input", z.prettifyError(r.error));
  return r.data;
}
