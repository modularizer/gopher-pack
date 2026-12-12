import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const defaultGame = "https://modularizer.github.io/gopher-slingshot/";

const publicHost = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62}$/;
const localSuffix = /\.(?:localhost|local|localdomain|internal|lan|test|invalid|onion|home|arpa|example)$/;

export function publicHttps(input, label = "URL") {
  if (typeof input !== "string" || !input || input.length > 2048 || /[\\\s]/.test(input))
    throw new Error(label + " must be a complete public HTTPS URL.");
  const url = new URL(input);
  if (url.protocol !== "https:" || url.username || url.password || url.port || url.hash ||
      !publicHost.test(url.hostname) || localSuffix.test(url.hostname)) {
    throw new Error(label + " must be public HTTPS without credentials, a port, or a fragment.");
  }
  return url;
}

export function makeGopherLink(packUrl, sha256, gameBase = defaultGame) {
  const pack = publicHttps(packUrl, "Pack URL");
  if (!/\.(?:gopherpack|glb)$/i.test(pack.pathname))
    throw new Error("Use the direct .gopherpack or .glb URL (not a repo or release page).");
  const game = publicHttps(gameBase, "Gopher URL");
  if (game.search || game.href.length > 1024) throw new Error("Use the base Gopher game URL.");
  if (!game.pathname.endsWith("/creator-packs.html")) {
    game.pathname = game.pathname.replace(/\/?$/, "/") + "creator-packs.html";
  }
  const fragment = new URLSearchParams({ pack: pack.href });
  if (sha256 !== undefined) {
    if (!/^[a-f0-9]{64}$/.test(sha256)) throw new Error("SHA-256 must be 64 lowercase hex characters.");
    fragment.set("sha256", sha256);
  }
  if (fragment.toString().length >= 4096) throw new Error("The encoded link is too long for Gopher.");
  // Older installed game workers honor this flag and fetch the real importer HTML.
  game.searchParams.set("guide", "1");
  game.hash = fragment.toString();
  return game.href;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const [packUrl, sha256, gameBase, extra] = process.argv.slice(2);
    if (!packUrl || extra) throw new Error("Usage: node scripts/link.mjs <public-pack-url> [sha256] [game-base]");
    console.log(makeGopherLink(packUrl, sha256, gameBase));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
