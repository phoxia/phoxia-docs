import { error } from "@sveltejs/kit";
import { loadArticle } from "$lib/content/article";
import { articles } from "$lib/content/catalog";
export const entries = () => articles.map(({ slug }) => ({ article: slug }));
export function load({ params }) { return loadArticle(params.article, "pt-BR") ?? error(404, "Artigo não encontrado"); }
