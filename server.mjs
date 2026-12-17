import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL(".", import.meta.url)));
const PORT = Number(process.env.PORT) || 5180;
const HOST = "127.0.0.1";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
};

function resolveSafe(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const relative = normalize(decoded).replace(/^([/\\])+/, "");
  const file = resolve(join(ROOT, relative));
  if (file !== ROOT && !file.startsWith(ROOT + sep)) return null;
  return file;
}

async function findFile(pathname) {
  const target = resolveSafe(pathname);
  if (!target) return { status: 403 };

  const candidates = [target];
  if (!extname(target)) {
    candidates.push(target + ".html", join(target, "index.html"));
  }

  for (const candidate of candidates) {
    const info = await stat(candidate).catch(() => null);
    if (info?.isFile()) return { status: 200, file: candidate };
    if (info?.isDirectory()) {
      const index = join(candidate, "index.html");
      const indexInfo = await stat(index).catch(() => null);
      if (indexInfo?.isFile()) return { status: 200, file: index };
    }
  }
  return { status: 404 };
}

function send(res, status, body, headers = {}) {
  res.writeHead(status, {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store",
    ...headers,
  });
  res.end(body);
}

const server = createServer(async (req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return send(res, 405, "Method Not Allowed", { Allow: "GET, HEAD" });
  }

  const url = new URL(req.url ?? "/", `http://${req.headers.host ?? HOST}`);
  const { status, file } = await findFile(url.pathname);

  if (status !== 200) {
    const message = status === 403 ? "Forbidden" : "Not Found";
    return send(res, status, `${message}: ${url.pathname}`);
  }

  try {
    const data = await readFile(file);
    res.writeHead(200, {
      "Content-Type": MIME[extname(file).toLowerCase()] ?? "application/octet-stream",
      "Content-Length": data.length,
      "Cache-Control": "no-store",
    });
    res.end(req.method === "HEAD" ? undefined : data);
    console.log(`${req.method} ${url.pathname} 200`);
  } catch (error) {
    console.error(error);
    send(res, 500, "Internal Server Error");
  }
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Cổng ${PORT} đang được dùng. Chạy cổng khác: PORT=5181 npm run dev`);
    process.exit(1);
  }
  throw error;
});

server.listen(PORT, HOST, () => {
  console.log(`VoiceLab đang chạy tại http://localhost:${PORT}`);
  console.log(`Thư mục gốc: ${ROOT}`);
  console.log("Dừng server: Ctrl + C");
});
