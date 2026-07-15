import { redirect } from "@sveltejs/kit";
import { docsHref, getProduct } from "$lib/content/products";
export function load() { redirect(308, docsHref("kit", getProduct("kit")!.latestVersion, "quick-start")); }
