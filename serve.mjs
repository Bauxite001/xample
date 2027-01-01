// Shows the finished site from the "out" folder. Needs Node.js and nothing else.
// It uses the first free port, so it can't clash with another site that is still running,
// and it reads every file fresh, so a rebuild can't leave the page and its scripts out of step.
import { createServer } from "node:http";
import { readFile, access } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "out");
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml", ".webp": "image/webp",
  ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".woff2": "font/woff2", ".mp4": "video/mp4",
};

try {
  await access(path.join(root, "index.html"));
} catch {
  console.error('\n  There is no finished site yet. Run "npm install", then "npm run build", then "npm start".\n');
  process.exit(1);
}

const server = createServer(async (req, res) => {
  try {
    let name = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (name.endsWith("/")) name += "index.html";
    const file = path.join(root, path.normalize(name));
    if (!file.startsWith(root + path.sep)) throw new Error("outside the site");
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[path.extname(file).toLowerCase()] ?? "application/octet-stream", "Cache-Control": "no-store" });
    res.end(req.method === "HEAD" ? undefined : body);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain", "Cache-Control": "no-store" });
    res.end("Not found");
  }
});

let port = Number(process.env.PORT) || 4300;
server.on("error", (e) => {
  if (e.code !== "EADDRINUSE") throw e;
  server.listen(++port, "127.0.0.1");
});
server.on("listening", () => {
  const url = `http://127.0.0.1:${port}`;
  console.log(`\n  CLEANIT is running at ${url}\n  Keep this window open. Press Ctrl+C to stop.\n`);
  if (process.env.NO_OPEN) return;
  const [cmd, args] = process.platform === "win32" ? ["cmd", ["/c", "start", "", url]] : process.platform === "darwin" ? ["open", [url]] : ["xdg-open", [url]];
  spawn(cmd, args, { stdio: "ignore", detached: true }).on("error", () => {}).unref();
});
server.listen(port, "127.0.0.1");
