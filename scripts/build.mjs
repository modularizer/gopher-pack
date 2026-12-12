import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { makeGopherLink, publicHttps } from "./link.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const destination = join(root, "dist");
const commands = process.argv.slice(2);
const options = new Map();
for (let index = 0; index < commands.length; index += 2) {
  const [key, value] = [commands[index], commands[index + 1]];
  if (!["--pack", "--base-url", "--game-url"].includes(key) || !value || value.startsWith("--") || options.has(key)) {
    throw new Error("Usage: node scripts/build.mjs [--pack examples/starter] [--base-url https://owner.github.io/repo/] [--game-url https://modularizer.github.io/gopher-slingshot/]");
  }
  options.set(key, value);
}
const folder = resolve(root, options.get("--pack") ?? (process.env.PACK_DIR || "examples/starter"));
const baseSource = options.get("--base-url") ?? process.env.PAGES_BASE_URL;
const gameBase = options.get("--game-url") ?? (process.env.GOPHER_GAME_URL || undefined);
const openEnabled = process.env.GOPHER_OPEN_ENABLED !== "false";
const base = baseSource ? publicHttps(baseSource, "Pages base URL") : undefined;
if (base?.search) throw new Error("Pages base URL cannot have a query.");
if (base) base.pathname = base.pathname.replace(/\/?$/, "/");

const manifest = JSON.parse(await readFile(join(folder, "gopher-pack.json"), "utf8"));
if (typeof manifest.id !== "string" || !/^[a-z0-9][a-z0-9-]{0,71}$/.test(manifest.id))
  throw new Error("The pack ID is not safe as an output filename.");
const path = "packs/" + manifest.id + ".gopherpack";

await rm(destination, { recursive: true, force: true });
await mkdir(join(destination, "packs"), { recursive: true });
const artifact = join(destination, path);
const result = spawnSync(process.execPath, ["--experimental-strip-types", "scripts/export-gopher-pack.mjs", folder, artifact], {
  cwd: root,
  stdio: "inherit",
});
if (result.error) throw result.error;
if (result.status !== 0) throw new Error("Pack verification/export failed. Nothing was published.");

const bytes = await readFile(artifact);
const sha256 = createHash("sha256").update(bytes).digest("hex");
const publicUrl = base ? new URL(path, base).href : undefined;
const gopherLink = publicUrl ? makeGopherLink(publicUrl, sha256, gameBase) : undefined;
const data = {
  format: 1,
  pack: { id: manifest.id, name: manifest.name, version: manifest.version, license: manifest.license },
  file: { path, size: bytes.length, sha256, ...(publicUrl ? { url: publicUrl } : {}) },
  ...(gopherLink ? { openInGopher: gopherLink, openInGopherEnabled: openEnabled } : {}),
};
await writeFile(join(destination, "release.json"), JSON.stringify(data, null, 2) + "\n");
await writeFile(join(destination, ".nojekyll"), "");
await copyFile(join(root, "site", "styles.css"), join(destination, "styles.css"));

const escaped = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);
const page = await readFile(join(root, "site", "index.html"), "utf8");
const substitutions = {
  NAME: escaped(manifest.name),
  VERSION: escaped(manifest.version),
  LICENSE: escaped(manifest.license),
  PATH: path,
  SIZE: escaped(bytes.length.toLocaleString("en-US") + " bytes"),
  SHA256: sha256,
  OPEN: gopherLink && openEnabled ? '<a class="primary" href="' + escaped(gopherLink) + '">Open in Gopher</a>' : "",
  NOTE: gopherLink && openEnabled ?
    "Gopher asks before downloading and verifies the exact file. You can also download the pack and add it from My Gopher → Packs." :
    "To install manually in a compatible Gopher build, open My Gopher → Packs → Add pack and choose the downloaded file. Older game builds without Packs cannot import it.",
};
await writeFile(join(destination, "index.html"), page.replace(/@@([A-Z0-9_]+)@@/g, (_match, key) => {
  if (!Object.hasOwn(substitutions, key)) throw new Error("Unknown page placeholder: " + key);
  return substitutions[key];
}));
console.log(`Built dist/ (${path}).`);
if (gopherLink) console.log("Open in Gopher: " + gopherLink);
