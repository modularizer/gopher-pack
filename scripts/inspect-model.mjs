/** Print the structure of a validated pack GLB. This does not render it. */
import { readFile, stat } from "node:fs/promises";
import { inspectPackModel } from "../packages/asset-packs/model.ts";
const path = process.argv[2];
if (!path || process.argv.length !== 3) throw Error("Usage: node --experimental-strip-types scripts/inspect-model.mjs path/to/model.glb");
if ((await stat(path)).size > 8 * 1024 * 1024) throw Error("Model exceeds the pack size limit of 8 MiB.");
const data = await readFile(path);
inspectPackModel(Uint8Array.from(data).buffer);
const json = JSON.parse(data.subarray(20, 20 + data.readUInt32LE(12)).toString());
const names = (indices) => indices.map(i => json.nodes?.[i]?.name ?? `Node ${i}`);
console.log(JSON.stringify({
  bytes: data.length,
  meshes: json.meshes?.map(mesh => ({
    name: mesh.name ?? null,
    primitives: mesh.primitives.map(p => ({
      vertices: json.accessors?.[p.attributes.POSITION]?.count ?? null,
      localBounds: [json.accessors?.[p.attributes.POSITION]?.min ?? null, json.accessors?.[p.attributes.POSITION]?.max ?? null],
      attributes: Object.keys(p.attributes)
    }))
  })) ?? [],
  skins: json.skins?.map(skin => ({name: skin.name ?? null,joints: names(skin.joints)})) ?? [],
  animations: json.animations?.map(a => ({name:a.name ?? null,channels:a.channels.length})) ?? []
},null,2));
