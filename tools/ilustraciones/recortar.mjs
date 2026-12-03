// Quita el papel blanco de una lámina de la suite (relleno desde los bordes) y la guarda como webp transparente.
// Uso: node tools/ilustraciones/recortar.mjs <entrada.jpg> <salida.webp> [tolerancia]
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [entrada, salida, tol = "14"] = process.argv.slice(2);
const perfil = mkdtempSync(join(tmpdir(), "jano-recorte-"));
const chrome = spawn(process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ["--headless=new", "--remote-debugging-port=9337", `--user-data-dir=${perfil}`, "about:blank"], { stdio: "ignore" });
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
let pagina;
for (let k = 0; k < 60 && !pagina; k++) {
  await esperar(500);
  pagina = await fetch("http://127.0.0.1:9337/json").then((r) => r.json()).then((l) => l.find((t) => t.type === "page")).catch(() => undefined);
}
const ws = new WebSocket(pagina.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
const enviar = (method, params) => new Promise((r) => { ws.onmessage = (m) => r(JSON.parse(m.data)); ws.send(JSON.stringify({ id: 1, method, params })); });
const datos = "data:image/jpeg;base64," + readFileSync(entrada).toString("base64");
const expresion = `new Promise((listo) => { const im = new Image(); im.onload = () => {
  const W = im.width, H = im.height, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"); g.drawImage(im, 0, 0);
  const d = g.getImageData(0, 0, W, H), p = d.data, base = [p[0], p[1], p[2]], visto = new Uint8Array(W * H), pila = [];
  const lejos = (i) => Math.max(Math.abs(p[i*4]-base[0]), Math.abs(p[i*4+1]-base[1]), Math.abs(p[i*4+2]-base[2]));
  for (let x = 0; x < W; x++) pila.push(x, (H-1)*W + x); for (let y = 0; y < H; y++) pila.push(y*W, y*W + W - 1);
  while (pila.length) { const i = pila.pop(); if (visto[i]) continue; visto[i] = 1; const l = lejos(i); if (l > ${Number(tol)}) continue;
    p[i*4+3] = l < ${Number(tol)} * .5 ? 0 : Math.round(255 * (l - ${Number(tol)} * .5) / (${Number(tol)} * .5));
    const x = i % W; if (x > 0) pila.push(i-1); if (x < W-1) pila.push(i+1); if (i >= W) pila.push(i-W); if (i < W*(H-1)) pila.push(i+W); }
  g.putImageData(d, 0, 0); listo(c.toDataURL("image/webp", .92)); }; im.src = ${JSON.stringify(datos)}; })`;
const res = await enviar("Runtime.evaluate", { expression: expresion, awaitPromise: true, returnByValue: true });
writeFileSync(salida, Buffer.from(res.result.result.value.split(",")[1], "base64"));
console.log("recortada:", salida);
ws.close();
chrome.kill();
await esperar(800);
rmSync(perfil, { recursive: true, force: true, maxRetries: 5 });
process.exit(0);
