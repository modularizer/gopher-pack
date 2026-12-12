# Gopher Pack 🦫

Make something your gopher can wear, a gag you can send to a friend, or a course you can play. This is a small, working starter kit, not a fork of the game. **Trail Kit** includes an original 3D compass, a sendable gag, and an Atlantic cities and trivia course in separate child packs.

[Download Trail Kit](https://raw.githubusercontent.com/modularizer/gopher-pack/main/releases/trail-kit-v1.0.0.gopherpack) · [Authoring with AI](docs/prompts.md) · [Rig and slingshots](docs/rig-and-slingshots.md) · [Pack format](docs/format.md)

## Try it first

1. Install **Node.js 22.12+**. No npm install or API key is needed.
2. Clone this repository. Run `npm run verify`, then `npm run build`.
3. In an import-capable build of Gopher, open **My Gopher → Packs → Add pack**. Drop in the generated `.gopherpack` or choose **Open a pack folder** and select `examples/starter`.
4. Pick **Field Compass** to preview the model. Try **Atlantic Hop: Cities** for the course. In multiplayer standings, the **Compass Check** Gag‑o‑Gram sends just that entry, not the whole bundle.

## Build your own

```sh
npm run init-pack -- my-pack sunset-club bundle
npm run stamp -- my-pack       # refresh sizes and hashes after your edits
npm run verify-pack -- my-pack
npm run export -- my-pack sunset-club.gopherpack
```

Use `prop`, `course`, or `bundle` when scaffolding. To publish your changes with this repository's Pages workflow, edit `examples/starter` or set the `PACK_DIR` repository variable to the path you use. Keep the package ID stable; bump the version when changing the content.

| Command | What it does |
| --- | --- |
| `npm run verify` | Check the starter and every included pack against the game's rules. |
| `npm test` | Exercise stamp, validation and archive export on temporary copies. |
| `npm run dev` | Open a local preview of the release page and rebuild after example changes. Test the game by dropping the built file in, not by using a localhost download link. |
| `npm run build` | Create the release page and pack in `dist/`. |
| `npm run link -- https://your-name.github.io/your-repo/path.gopherpack SHA256` | Print a Gopher import link. SHA‑256 is optional; the release build always includes a checksum. |
| `node --experimental-strip-types scripts/inspect-model.mjs path/to/model.glb` | Inspect primitive, skin, joint, animation and accessor information before trying it in the game. |

## Publish on Pages

In your copy of the repo, go to **Settings → Pages → Build and deployment → Source → GitHub Actions**, then run **Publish pack to Pages** from **Actions**. A push affecting the pack or build files also runs it. See GitHub’s [Pages setup instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

The release page offers **Open in Gopher** and **Download pack**. The first opens Gopher’s confirmation screen with a direct HTTPS URL and byte-for-byte checksum of the hosted file. It does not download before the player confirms. Use the URL from your own Pages deployment, not a GitHub `blob` page or a redirecting download URL. The current public game has not enabled pack imports yet, so the release page initially shows direct download and compatible-build instructions. Once the importer is live, set the repository variable `GOPHER_OPEN_ENABLED=true` and publish again. Set `GOPHER_GAME_URL` to point at a different compatible game build. If you replace the published bytes, share the new checksum-pinned link; old links will intentionally reject the change.

## Boundaries

Packs contain data, never JavaScript. Pass validation and then test in the actual game: schema compatibility doesn't prove a costume fits, a gag reads, or any particular phase supports the effect you want. The game owns scoring, launch physics, and its built-in rotations. The [format guide](docs/format.md) lists exactly what a pack can and cannot change.

The original starter art and sample data are CC0. See [LICENSE](LICENSE) for the template code. Use only assets you’re allowed to distribute.
