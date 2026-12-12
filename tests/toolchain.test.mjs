import assert from "node:assert/strict";
import test from "node:test";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { unpackPackFile } from "../apps/web/src/creatorPacks/archive.ts";
import { makeGopherLink } from "../scripts/link.mjs";

const run = (script, ...args) => execFileSync(process.execPath,["--experimental-strip-types",script,...args], {encoding:"utf8",stdio:["ignore","pipe","pipe"]});
test("exports a deterministic pack using the game's archive and validates the file", async () => {
  const folder = await mkdtemp(join(tmpdir(),"gopher-template-"));
  try {
    const first=join(folder,"first.gopherpack"), second=join(folder,"second.gopherpack");
    assert.match(run("scripts/asset-pack.mjs","verify","examples/starter"), /3 pack\(s\)/);
    run("scripts/export-gopher-pack.mjs","examples/starter",first);
    run("scripts/export-gopher-pack.mjs","examples/starter",second);
    const bytes=await readFile(first);
    assert.deepEqual(bytes,await readFile(second));
    const files=await unpackPackFile(new Blob([bytes]));
    assert.ok(files.has("packs/trail-props/models/field-compass.glb"));
    assert.equal(files.size,4);
    const hash=createHash("sha256").update(bytes).digest("hex");
    const url="https://your-name.github.io/your-pack/packs/trail-kit.gopherpack";
    const link=new URL(makeGopherLink(url,hash));
    assert.equal(link.pathname,"/gopher-slingshot/creator-packs.html");
    const query=new URLSearchParams(link.hash.slice(1));
    assert.equal(query.get("pack"),url);
    assert.equal(query.get("sha256"),hash);
  } finally {await rm(folder,{recursive:true,force:true});}
});

test("scaffolds a course and refreshes nested manifest checksums", async () => {
  const folder=await mkdtemp(join(tmpdir(),"gopher-draft-"));
  try{
    const pack=join(folder,"custom");
    run("scripts/asset-pack.mjs","init",pack,"sunset-club","bundle");
    const child=join(pack,"packs/trail-course/gopher-pack.json");
    const data=JSON.parse(await readFile(child,"utf8"));data.name="Edited course";
    await writeFile(child,JSON.stringify(data));
    assert.throws(()=>run("scripts/asset-pack.mjs","verify",pack),/SHA-256 mismatch/);
    run("scripts/asset-pack.mjs","stamp",pack);
    assert.match(run("scripts/asset-pack.mjs","verify",pack),/sunset-club@0.1.0/);
  }finally{await rm(folder,{recursive:true,force:true});}
});
