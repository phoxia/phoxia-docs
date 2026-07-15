import { error } from "@sveltejs/kit";
import { getProduct, getVersion, products } from "$lib/content/products";

export const entries = () => products.flatMap((product) => product.versions.map(({ version }) => ({ product: product.slug, version })));

export function load({ params }) {
  const product = getProduct(params.product);
  const release = getVersion(params.product, params.version);
  if (!product || !release) error(404, "Versão da documentação não encontrada");
  return { product, release, locale: "pt-BR" as const };
}
