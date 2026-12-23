const http = require("http");
const fs = require("fs");
const path = require("path");
const { handleDecide } = require("./api/decide");

// 读取本地 .env（仅本地开发用，不依赖第三方包）
function loadEnv() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnv();

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
};

const PORT = Number(process.env.PORT || 3000);

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (urlPath === "/api/decide" && req.method === "POST") {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 20000) req.destroy();
    });
    req.on("end", async () => {
      try {
        const body = raw ? JSON.parse(raw) : {};
        const result = await handleDecide(body);
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(result));
      } catch (err) {
        res.writeHead(err.status || 500, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ error: err.message || "服务异常" }));
      }
    });
    return;
  }

  const safePath = urlPath === "/" ? "/index.html" : path.normalize(urlPath).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(__dirname, safePath);
  if (
    !filePath.startsWith(__dirname) ||
    safePath.startsWith("/.env") ||
    safePath.startsWith("/api/") ||
    safePath === "/server.js"
  ) {
    res.writeHead(404);
    res.end("Not Found");
    return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    res.end(content);
  });
});

server.listen(PORT, "127.0.0.1", () => {
  const hasKey =
    Boolean(process.env.SILICONFLOW_API_KEY) &&
    process.env.SILICONFLOW_API_KEY !== "your_siliconflow_api_key_here";
  console.log(`冷静决策台已启动：http://127.0.0.1:${PORT}`);
  console.log(hasKey ? "状态：已检测到 SILICONFLOW_API_KEY（真实 AI 模式）" : "状态：未配置 .env 密钥（将提示配置或回退演示模式）");
});
