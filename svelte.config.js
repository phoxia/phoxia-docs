import adapter from "@sveltejs/adapter-static";

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    adapter: adapter({ pages: "build", assets: "build", strict: true }),
    prerender: {
      handleUnseenRoutes: ({ routes, message }) => {
        const emptyPublicCatalogRoutes = new Set(["/rfcs/[rfc]", "/pt-BR/rfcs/[rfc]"]);
        if (routes.some((route) => !emptyPublicCatalogRoutes.has(route))) throw new Error(message);
      }
    }
  },
};

export default config;
