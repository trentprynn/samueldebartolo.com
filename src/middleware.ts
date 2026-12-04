import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async ({ url }, next) => {
  if (!import.meta.env.DEV || url.pathname !== "/_image") return next();

  // During development, edits can change image bytes without changing the URL.
  const response = await next();
  response.headers.set("Cache-Control", "no-store");
  return response;
});
