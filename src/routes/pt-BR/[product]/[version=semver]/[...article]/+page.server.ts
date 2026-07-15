import { error } from "@sveltejs/kit";
import { loadArticle } from "$lib/content/article";
import { listDocuments, products } from "$lib/content/products";

export const entries = () => products.flatMap((product) => product.versions.flatMap(({ version }) => listDocuments(product.slug, version).map(({ slug: article }) => ({ product: product.slug, version, article }))));

export function load({ params }) {
  return loadArticle(params.product, params.version, params.article, "pt-BR") ?? error(404, "Artigo não encontrado");
}
