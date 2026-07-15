import { error, redirect } from "@sveltejs/kit";
import { getProduct, products } from "$lib/content/products";
export const entries=()=>products.map(({slug:product})=>({product}));
export const load=({params})=>{const product=getProduct(params.product);if(!product)error(404,"Product not found");redirect(308,`/${product.slug}/${product.latestVersion}`)};
