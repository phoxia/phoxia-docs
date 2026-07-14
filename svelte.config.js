import adapter from "@sveltejs/adapter-static";

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    adapter: adapter({ pages: "build", assets: "build", strict: true }),
    prerender: {
      handleHttpError: ({ path, message }) => {
        if (path === "/kit" || path === "/pt-BR") return;
        throw new Error(message);
      },
    },
  },
};

export default config;
