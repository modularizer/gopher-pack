# Build a Gopher pack, not a game patch

Start with [prompts](docs/prompts.md), the [format and limits](docs/format.md), and the [measured rig and slingshots](docs/rig-and-slingshots.md). If this file was copied into a new pack folder, read these documents from the template root.

1. Confirm what the player should see or do. Start with the smallest editable example in `examples/starter`. Keep your work inside the new pack, not the template tooling or the game.
2. Reuse the Classic rest pose, scale, joint names, skin hierarchy and inverse bind matrices when making a costume or character. For a hat, handheld item or effect, prefer a rigid prop with the correct mount and a purposeful pivot. Work in glTF coordinates when writing the manifest.
3. Put models, textures and audio inside the pack. Export GLB with embedded textures. Declare referenced files and track their license. Never include scripts, extra payloads, remote assets, or downloaded third-party material without permission.
4. Run stamp after editing files; verify and export the exact pack you intend to give the player. Do not hand-edit checksums or weaken the validator to force a file through.
5. Import it into the actual game. A costume must fit front, side and rear and through motion; a prop must stay attached; a gag should read from the player camera. Test on a phone-sized screen and use actual in-game screenshots or clips. Say plainly what could not be checked.
6. Deliver the validated `.gopherpack`, a preview, and the key checks you ran. Do not upload or change the game without approval.
