import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    tailwindcss(),
    reactRouter(),
    tsconfigPaths(),
    {
      name: "chrome-devtools-probe",
      configureServer(server) {
        // Answer Chrome's optional workspace lookup before it reaches React Router.
        server.middlewares.use((req, res, next) => {
          if (req.url?.split("?")[0] !== "/.well-known/appspecific/com.chrome.devtools.json") {
            return next();
          }
          res.writeHead(404).end();
        });
      },
    },
  ],
});
