import { redirect } from "@sveltejs/kit";
import { docsHref, getProduct } from "$lib/content/products";

export function load() {
  const product = getProduct("kit")!;
  redirect(308, docsHref(product.slug, product.latestVersion, "", "pt-BR"));
}
