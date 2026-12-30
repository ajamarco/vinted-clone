// Pages a user may be returned to after signing in or signing up. "next" comes
// from the address bar, so only exact matches are followed; anything else could
// send the user to another website.
export const ALLOWED_REDIRECT_PATHS: readonly string[] = ["/sell"];

export const getAllowedRedirectPath = (value: unknown): string | null =>
  typeof value === "string" && ALLOWED_REDIRECT_PATHS.includes(value)
    ? value
    : null;
