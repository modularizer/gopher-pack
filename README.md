# Gopher Pack 🦫

Make something your gopher can wear, a gag you can send to a friend, or a course you can play. This is a small, working starter kit, not a fork of the game. **Trail Kit** includes an original 3D compass, a sendable gag, and an Atlantic cities and trivia course in separate child packs.

[Download Trail Kit](https://raw.githubusercontent.com/modularizer/gopher-pack/main/releases/trail-kit-v1.0.0.gopherpack) · [Authoring with AI](docs/prompts.md) · [Rig and slingshots](docs/rig-and-slingshots.md) · [Pack format](docs/format.md)

## Make a pack with AI

Copy this into your AI tool and add your idea after the colon:

```text
Read https://github.com/modularizer/gopher-pack and make me a custom Gopher Slingshot pack to:
```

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

Use `prop`, `course`, or `bundle` when scaffolding. To publish your changes, edit `examples/starter` or pass your folder as `--pack my-pack` to the build command. The Actions workflow validates and builds; it does not deploy. Keep the package ID stable; bump the version when changing the content.

| Command | What it does |
| --- | --- |
| `npm run verify` | Check the starter and every included pack against the game's rules. |
| `npm test` | Exercise stamp, validation and archive export on temporary copies. |
| `npm run dev` | Open a local preview of the release page and rebuild after example changes. Test the game by dropping the built file in, not by using a localhost download link. |
| `npm run build` | Create the release page and pack in `dist/`. |
| `npm run link -- https://your-name.github.io/your-repo/path.gopherpack SHA256` | Print a Gopher import link. SHA‑256 is optional; the release build always includes a checksum. |
| `node --experimental-strip-types scripts/inspect-model.mjs path/to/model.glb` | Inspect primitive, skin, joint, animation and accessor information before trying it in the game. |

## Publish on Pages

Use **Settings → Pages → Build and deployment → Source → Deploy from a branch**, choose **gh-pages / (root)**, and save. The official template includes that branch. In a fork or generated copy, create it if it’s not there. See GitHub's [branch publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

```sh
npm run build -- --base-url https://YOUR-NAME.github.io/YOUR-REPO/
```

Put the **contents** of `dist/` at the root of the `gh-pages` branch and commit there, including `.nojekyll`. To refresh the site, rebuild and update that branch. The validation workflow never pushes or deploys.

**Download pack** always works once Pages is live. **Open in Gopher** is included by default when you supply a public Pages base URL. Set `GOPHER_OPEN_ENABLED=false` to build a download-only page. Set `GOPHER_GAME_URL` to target a different compatible build. The generated link opens Gopher’s confirmation screen with a direct HTTPS URL and checksum, and nothing is downloaded before the player confirms. Use the URL from your own deployment, not a GitHub `blob` page or a redirecting download URL. If you replace the published bytes, share the new checksum-pinned link.

## Boundaries

Packs contain data, never JavaScript. Pass validation and then test in the actual game: schema compatibility doesn't prove a costume fits, a gag reads, or any particular phase supports the effect you want. The game owns scoring, launch physics, and its built-in rotations. The [format guide](docs/format.md) lists exactly what a pack can and cannot change.

The original starter art and sample data are CC0. See [LICENSE](LICENSE) for the template code. Use only assets you’re allowed to distribute.
