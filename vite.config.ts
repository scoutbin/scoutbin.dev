import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

const entries = {
  main: "src/client/main.ts",
  styles: "src/styles/global.css",
};

// Renders pages on request in dev, using the same entry as the build.
function devPages(): Plugin {
  return {
    name: "dev-pages",
    configureServer(server) {
      return () => {
        server.middlewares.use(async (req, res, next) => {
          try {
            const url = req.originalUrl ?? "/";
            const path = new URL(url, "http://localhost").pathname;
            const { paths, render } = await server.ssrLoadModule(
              "/src/entry-server.tsx",
            );
            const found = paths.includes(path);
            const page = found ? path : "/404";
            const html = await server.transformIndexHtml(
              page,
              render(page, {
                js: ["/" + entries.main],
                css: ["/" + entries.styles],
                fonts: [],
              }),
            );
            res.statusCode = found ? 200 : 404;
            res.setHeader("Content-Type", "text/html");
            res.end(html);
          } catch (error) {
            next(error);
          }
        });
      };
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), devPages()],
  build: {
    manifest: true,
    modulePreload: false,
    rollupOptions: { input: entries },
  },
});
