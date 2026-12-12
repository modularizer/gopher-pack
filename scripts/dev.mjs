/** Local release preview. Only generated public files are exposed; binds to loopback. */
import { createServer } from "node:http";
import { readFile, watch } from "node:fs";
import { spawn } from "node:child_process";
import { resolve, sep, extname } from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("..", import.meta.url));
const dist = resolve(root, "dist");
const port = Number(process.env.PORT ?? "4173");
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw Error("Choose PORT from 1024–65535.");
const contentTypes = new Map([[".html","text/html; charset=utf-8"],[".css","text/css; charset=utf-8"],[".json","application/json"],[".gopherpack","application/octet-stream"]]);
let timer, child, pending = false;
const build = () => {
  if (child) { pending = true; return; }
  child = spawn(process.execPath, ["scripts/build.mjs"], {cwd:root, stdio:"inherit", env:{...process.env, PAGES_BASE_URL:""}});
  child.once("exit", (code) => {
    child = undefined;
    if (code !== 0) console.error("Pack failed validation. Stamp the changed files and fix the error above.");
    if (pending) { pending = false; build(); }
  });
};
build();
watch(resolve(root, process.env.PACK_DIR || "examples/starter"), {recursive:true}, () => {
  clearTimeout(timer);
  timer = setTimeout(build, 200);
}).on("error", error => console.error("Watching stopped:",error.message));
createServer((req,res) => {
  try {
    if (req.method !== "GET" && req.method !== "HEAD") {res.writeHead(405).end();return;}
    const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const target = resolve(dist, "." + (pathname === "/" ? "/index.html" : pathname));
    const type = contentTypes.get(extname(target));
    if (!target.startsWith(dist + sep) || !type) {res.writeHead(404).end("Not found");return;}
    readFile(target,(error,data)=>{
      if (error) {res.writeHead(404).end("Not built yet. Check your terminal.");return;}
      res.writeHead(200,{"content-type":type,"content-length":data.length,"cache-control":"no-store","x-content-type-options":"nosniff"});
      res.end(req.method === "HEAD" ? undefined : data);
    });
  } catch {res.writeHead(400).end("Invalid path");}
}).listen(port,"127.0.0.1",()=>{console.log(`Pack preview: http://127.0.0.1:${port}`);});
