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
          const path = new URL(req.url ?? "/", "http://localhost").pathname;
          const { paths, render } = await server.ssrLoadModule(
            "/src/entry-server.tsx",
          );
          if (!paths.includes(path)) return next();
          const html = await server.transformIndexHtml(
            path,
            render(path, {
              js: ["/" + entries.main],
              css: ["/" + entries.styles],
            }),
          );
          res.setHeader("Content-Type", "text/html");
          res.end(html);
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
