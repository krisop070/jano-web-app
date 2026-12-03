// Pinta las láminas con Chrome sin ventana y las guarda en apps/web/src/assets/fondos/<nombre>.webp.
// Uso:  node tools/ilustraciones/pintar.mjs <nombre…>   (sin argumentos: todas)  [--salida carpeta]
// Requiere Node 22 y Google Chrome (ruta alternativa en la variable CHROME). No usa servicios externos.
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, readdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const aqui = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const i = args.indexOf("--salida");
const salida = i >= 0 ? resolve(args.splice(i, 2)[1]) : resolve(aqui, "../../apps/web/src/assets/fondos");
const nombres = args.length ? args : readdirSync(join(aqui, "laminas")).filter((f) => f.endsWith(".js")).map((f) => f.slice(0, -3));
// Colores del sistema de diseño disponibles en las láminas como T["petrol-700"] ("r,g,b").
const tokens = Object.fromEntries([...readFileSync(resolve(aqui, "../../packages/design-tokens/tokens.css"), "utf8").matchAll(/--color-([a-z]+-\d+):\s*#([0-9a-fA-F]{6})\b/g)]
  .map(([, nombre, hex]) => [nombre, [0, 2, 4].map((k) => parseInt(hex.slice(k, k + 2), 16)).join(",")]));
const pinceles = `const T = ${JSON.stringify(tokens)};\n` + readFileSync(join(aqui, "pinceles.js"), "utf8");

const perfil = mkdtempSync(join(tmpdir(), "jano-laminas-"));
const chrome = spawn(process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ["--headless=new", "--remote-debugging-port=9336", `--user-data-dir=${perfil}`, "about:blank"], { stdio: "ignore" });
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
let pagina;
for (let k = 0; k < 60 && !pagina; k++) {
  await esperar(500);
  pagina = await fetch("http://127.0.0.1:9336/json").then((r) => r.json()).then((l) => l.find((t) => t.type === "page")).catch(() => undefined);
}
const ws = new WebSocket(pagina.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pendientes = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); pendientes.get(d.id)?.(d); };
const enviar = (method, params) => new Promise((r) => { pendientes.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });

for (const nombre of nombres) {
  const lamina = readFileSync(join(aqui, "laminas", `${nombre}.js`), "utf8");
  const res = await enviar("Runtime.evaluate", { returnByValue: true, expression: `(() => {\n${pinceles}\n${lamina}\nreturn c.toDataURL("image/webp", .92);\n})()` });
  const url = res.result.result.value;
  if (!url) { console.error(nombre, JSON.stringify(res.result).slice(0, 600)); process.exitCode = 1; continue; }
  writeFileSync(join(salida, `${nombre}.webp`), Buffer.from(url.split(",")[1], "base64"));
  console.log("pintada:", nombre);
}
ws.close();
chrome.kill();
await esperar(800);
rmSync(perfil, { recursive: true, force: true, maxRetries: 5 });
process.exit(process.exitCode ?? 0);
