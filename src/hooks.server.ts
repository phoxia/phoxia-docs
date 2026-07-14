import type { Handle } from "@sveltejs/kit";

export const handle: Handle = ({ event, resolve }) => resolve(event, {
  transformPageChunk: ({ html }) => html.replace('lang="en-US"', `lang="${event.url.pathname.startsWith("/pt-BR") ? "pt-BR" : "en-US"}"`),
});
