import type { ContentfulStatusCode } from "hono/utils/http-status";

// Thrown anywhere in a handler; app.onError turns it into { error: { code, message } }.
export class ApiError extends Error {
  constructor(
    readonly status: ContentfulStatusCode,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

export const notFound = (what: string) => new ApiError(404, "not_found", `${what} not found`);
