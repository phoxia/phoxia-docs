import { redirect, type Handle } from "@sveltejs/kit";
import { docsHref, getDocument, getProduct, type Locale } from "$lib/content/products";

export const handle: Handle = ({ event, resolve }) => {
  const locale: Locale = event.url.pathname === "/pt-BR" || event.url.pathname.startsWith("/pt-BR/") ? "pt-BR" : "en";
  const segments = event.url.pathname.replace(/^\/pt-BR(?=\/|$)/, "").split("/").filter(Boolean);
  const [productSlug, legacyArticle] = segments;
  const product = productSlug && getProduct(productSlug);

  if (segments.length === 2 && product && legacyArticle && getDocument(product.slug, product.latestVersion, legacyArticle)) {
    redirect(308, `${docsHref(product.slug, product.latestVersion, legacyArticle, locale)}${event.url.search}`);
  }

  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace('lang="en-US"', `lang="${locale === "pt-BR" ? "pt-BR" : "en-US"}"`),
  });
};
