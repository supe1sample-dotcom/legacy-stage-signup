import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const policy =
  readFileSync(new URL("./public/_headers", import.meta.url), "utf8").split(/\r?\n\r?\n/)[0] ?? "";
const headers: Record<string, string> = { "Cache-Control": "no-store" };
for (const line of policy.split(/\r?\n/).slice(1)) {
  const pos = line.indexOf(":");
  if (pos > 0) headers[line.slice(0, pos).trim()] = line.slice(pos + 1).trim();
}
const developmentHeaders = { ...headers };
delete developmentHeaders["Content-Security-Policy"];
delete developmentHeaders["Strict-Transport-Security"];
export default defineConfig({
  server: { headers: developmentHeaders },
  preview: { headers },
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
