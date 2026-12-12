# Format and compatibility

The root `gopher-pack.json` declares `formatVersion: 1`, a stable ID, semantic version, display name and license. Paths are relative to the manifest that owns them. A bundle’s `packs` entries point to child `packs/<folder>/gopher-pack.json` manifests and pin their exact SHA‑256. Run stamp from the root to update hashes from the leaves inward. Don’t paste hashes from a different build.

- **Characters/costumes:** `rig: "classic-v1"`, skinned GLB. Use a rig reference from the game; the starter does not relicense or redistribute the game’s gopher mesh.
- **Gear:** rigid GLB plus `transform` with mount, position, rotation and scale. See the [rig reference](rig-and-slingshots.md) for conventions. Prefer embedded PNG or JPEG textures in the GLB. Standalone icons are PNG/WebP.
- **Gags/Gag-o-Grams:** transform, duration and phase. A format phase is not a promise that every app build plays a custom gag at that phase. The current custom Gag-o-Gram flow starts on the recipient’s next aiming screen; existing local copies need no new download.
- **Audio:** declare MP3/OGG as audio and reference it with `sound` or `clips`. The supported room music slot and gag clip shape are in the [schema](../packages/asset-packs/gopher-pack.schema.json).
- **Cities and courses:** see [Atlantic Hop](../examples/starter/packs/trail-course/gopher-pack.json). City/trivia/course and preset references must resolve inside the owning pack. A private-room required course needs player approval; the pack does not modify the global rotation.
- **Settings:** supported keys are in [gameplaySettings.ts](../packages/asset-packs/gameplaySettings.ts). The app validates ranges and scopes, and does not allow an arbitrary constants override.
- **Slingshot geometry:** a fit and staging reference for creators, not a pack entry type. Packs cannot replace core launch physics or application code.

Individual model limit **8 MiB**, icons **512 KiB**, audio clips **1 MiB**, each pack **24 MiB** of assets and a **32 KiB** manifest. A direct-hosted archive must fit within **8 MiB** total; use folder import for a larger valid bundle. Smaller is better for mobile and launch-time delivery. Bundle-wide nesting and count limits are enforced by the same validator as the game.

`stamp` locks declared files. `verify` checks the manifest, paths, assets and references without changing anything. Export includes only declared content. The JSON schema is an editor aid; executable validation is the authority. A passed validator is not a substitute for checking a model in the game.
