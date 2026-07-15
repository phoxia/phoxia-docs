import { error, redirect } from "@sveltejs/kit";
import { getDocument, getProduct, listDocuments, products } from "$lib/content/products";
export const entries=()=>products.flatMap(product=>listDocuments(product.slug,product.latestVersion).map(({slug:article})=>({product:product.slug,article})));
export const load=({params})=>{const product=getProduct(params.product);if(!product||!getDocument(product.slug,product.latestVersion,params.article))error(404,"Artigo não encontrado");redirect(308,`/pt-BR/${product.slug}/${product.latestVersion}/${params.article}`)};
