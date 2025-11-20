import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path, { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { type Plugin, defineConfig } from "vite";

// Plugin to inject VITE_APP_ID from multiple sources
function nutAppIdPlugin() {
  return {
    name: "nut-app-id",
    config(config: any) {
      let appId = null;

      // Try to get appId from environment variable first
      if (process.env.VITE_APP_ID) {
        appId = process.env.VITE_APP_ID;
        console.log(`[nut-app-id] Using VITE_APP_ID from environment: ${appId}`);
      }

      // Try package.json if no environment variable
      if (!appId) {
        try {
          const packageJsonPath = path.join(process.cwd(), "package.json");

          if (fs.existsSync(packageJsonPath)) {
            const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
            if (packageJson.appId) {
              appId = packageJson.appId;
              console.log(`[nut-app-id] Using appId from package.json: ${appId}`);
            }
          }
        } catch (error) {
          console.warn("[nut-app-id] Error reading package.json:", error.message);
        }
      }

      // Generate a random UUID as fallback
      if (!appId) {
        appId = randomUUID();
        console.log(`[nut-app-id] Generated fallback appId: ${appId}`);
      }

      // Inject the app ID as an environment variable for Vite
      config.define = config.define || {};
      config.define["import.meta.env.VITE_APP_ID"] = JSON.stringify(appId);
    },
  };
}

export function cssTitle(): Plugin {
  return {
    name: "vite-plugin-css-title",
    transformIndexHtml: {
      order: "pre",
      handler: async (html) => {
        try {
          const cssPath = path.resolve(process.cwd(), "src/index.css");
          const cssContent = fs.readFileSync(cssPath, "utf-8");

          const titleMatch = cssContent.match(/--app-title:\s*['"]([^'"]+)['"]/);

          if (titleMatch?.[1]) {
            const appTitle = titleMatch[1];
            const updatedHtml = html.replace(/<title>.*?<\/title>/, `<title>${appTitle}</title>`);
            return updatedHtml;
          }

          return html;
        } catch (error) {
          console.warn("Failed to read CSS file for app title:", error);
          return html;
        }
      },
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), nutAppIdPlugin(), cssTitle()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
});
