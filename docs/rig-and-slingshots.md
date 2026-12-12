# Classic gopher rig & launcher art reference

This is an art-fit reference for the in-game Classic rig and procedural launcher models. Measurements below come from the compact Classic replay GLB and the game's launcher scene code, not from screenshots or a differently posed remake. They are **game art units**, not construction dimensions. Poses, overlays, and camera projection change the apparent outline.

## Axes and scale

| Frame | Up | Front / depth | Origin and scale |
| --- | --- | --- | --- |
| Classic GLB bind space | +Y | +Z toward nose; −Z toward tail | `Root` at (0, 0, 0), just below the soles. Classic's original dimensions are in this space. |
| Normalized gopher/stage space | +Y | Gopher's own +Z is still its face before stage posing | Feet on Y=0, centered in X and Z at rest. The game normalizes bind height to **0.89** stage units. |
| Launcher frame | +Y | +Z is the draw side, not the shot direction | Its origin is centered at the base of the frame. The seated actor is turned almost 180° about +Y, facing toward the fork. |
| Blender | +Z | Use the imported reference orientation | Let glTF import/export remap axes. Don't add a second 90° correction, or export the Blender viewport coordinates directly as manifest positions. |

The **compact replay/starter** meshes have these bind-position bounds, rounded to 0.001. Width includes arms, depth includes tail and muzzle, height excludes outfits. The high-detail Classic model has longer fur silhouettes; it uses the same joint hierarchy.

| Mesh | X min…max | Y min…max | Z min…max | W × H × D |
| --- | ---: | ---: | ---: | ---: |
| Classic replay / starter | −0.950…+0.950 | +0.009…+2.740 | −0.774…+0.723 | 1.900 × 2.730 × 1.497 |
| High-detail Classic | −1.034…+1.005 | +0.009…+2.815 | −0.836…+0.727 | 2.039 × 2.806 × 1.563 |

Useful stations in compact bind space: ear caps reach Y≈2.735 and X≈±0.569; the paired eye geometry spans about Y=2.308–2.565 and Z=0.225–0.426; nose projects to Z≈0.714 and front of the upper muzzle to Z≈0.723; tail reaches Z≈−0.774 around Y=0.406–1.000. Treat these as fit checks, not collision walls or exact surfaces at every point. A low-band hat should leave daylight above the eyelid and around the bases of both ears, not just clear the crest.

## Skin joints and rig identity

The rig ID for `costume` and `character` entries is **`classic-v1`**. These are full rig overlays; they do not take a manifest transform. The scene wrapper is not a skin joint. The 22 bone names below are case-sensitive as exported; spaces in helper names and the dots before `L` or `R` matter. In this GLB `.L` has negative X, `.R` positive X. Don't infer sides from a mirrored viewport.

```text
Root
└─ Hips
   ├─ Spine
   │  └─ Chest
   │     ├─ Neck
   │     │  └─ Head
   │     │     ├─ Jaw
   │     │     ├─ Eye.L
   │     │     └─ Eye.R
   │     ├─ UpperArm.L
   │     │  ├─ Forearm.L
   │     │  │  ├─ Hand.L
   │     │  │  └─ Wrist bend.L
   │     │  └─ Elbow bend.L
   │     └─ UpperArm.R
   │        ├─ Forearm.R
   │        │  ├─ Hand.R
   │        │  └─ Wrist bend.R
   │        └─ Elbow bend.R
   ├─ Leg.L
   ├─ Leg.R
   └─ Tail
```

Parent-local bind translations, rounded to 0.001, are useful for diagnosis. **They do not replace the original armature or inverse bind matrices.**

| Joint(s) | Parent-local (X, Y, Z) |
| --- | --- |
| `Root` | (0, 0, 0) |
| `Hips` | (0, 0.838, 0) |
| `Spine`, `Chest`, `Neck` | (0, 0.400, 0); (0, 0.380, 0); (0, 0.320, 0) |
| `Head`, `Jaw` | (0, 0.350, 0.030); (0, −0.335, 0.600) |
| `Eye.L/R` | (∓0.244, 0.115, 0.466) |
| `UpperArm.L/R` | (∓0.485, 0.070, −0.009) |
| `Forearm.L/R`, `Elbow bend.L/R` | (∓0.325, −0.339, 0.152) |
| `Hand.L/R`, `Wrist bend.L/R` | (∓0.046, −0.241, 0.259) |
| `Leg.L/R` | (∓0.387, −0.270, −0.115) |
| `Tail` | (0, 0.120, −0.440) |

In the paired rows above `∓` means negative on .L and positive on .R. The wrist bind rotation is non-identity and mirrored; use the actual armature, not a hand-reconstructed hierarchy. Keep bone rolls, sibling helpers, and all skin bindings when exporting. In particular, do not export only the few active weighted bones and expect the full Classic rig matcher to accept it. The replay rig includes **Idle, Blink, PullBack, Dig, DigUnderground, Land, Crash, Wave** and airborne poses; these are useful stress poses, not clips you need to ship in every overlay.

### A rigid item usually doesn't need skinning

| Manifest mount | Parent at runtime | Suggested first check |
| --- | --- | --- |
| `head` | `Head` | Glasses bridge aligned to muzzle; frame clears eyelids and ears from profile. |
| `chest` | `Chest` | A pin or badge follows the torso and stays outside belly fur. |
| `left-paw` | `Forearm.L` | Check grip throughout the shot. This is **not** `Hand.L`. |
| `right-paw` | `Forearm.R` | Physically mirror geometry/pivot where appropriate; do not rely on a negative manifest scale. |
| `ground` | Gopher scene wrapper | Use this for freestanding pieces; set the model origin on its contact plane. It is not a global world coordinate. |

For `gear`, `gag`, and `gag-o-gram`, manifest `transform.position` is parent-local `[x,y,z]`, rotation is XYZ in **radians**, and scale is a positive uniform multiplier. Range checks are ±3 per position axis, ±2π per rotation axis, and scale 0.01–4. Bone attachments inherit the rig's normalization; `ground` attaches outside it. As a starting fit for a simple pin, set the GLB origin on the little backing plate and move the prop along chest-local +Z until the backing clears fur. Never bake offset twice in mesh and manifest.

## Nine in-game launcher silhouettes

The frame is procedural, not a replaceable slingshot GLB. Values are **idle visual anchor locations** in launcher-local stage units. The X entries give the centers on either side; their separation is twice the magnitude. These are **not total outside dimensions**, do not include thickness or decorative bits, and do not describe shot range, forces, or real-world launcher design.

| Launcher ID | Art silhouette | Fork locator X | Y | Z |
| --- | --- | ---: | ---: | ---: |
| `grass` | slender green stem and blades | ±0.490 | 1.600 | 0.030 |
| `toothpick` | slim wood with orange wrap | ±0.460 | 1.620 | 0.040 |
| `sapling` | uneven wood branches, leaves and roots | ±0.580 | 1.690 | 0.047 |
| `neighborhood` | bent wooden fork and dark wraps | ±0.550 | 1.680 | 0.060 |
| `region` | thicker wood with decorative metal collars | ±0.590 | 1.700 | 0.089 |
| `country` | ribbed alloy chassis | ±0.570 | 1.650 | 0.184 |
| `continent` | heavier alloy and side pods | ±0.620 | 1.680 | 0.184 |
| `orbital` | luminous crown arch; extends above the locators | ±0.610 | 1.650 | 0.184 |
| `planet` | wide swept arms and animated reactor rings | ±0.650 | 1.690 | 0.184 |

For accessory or gag staging, the visual padded saddle has an **oval** planform in seated gopher space: half-width X=0.275, half-depth Z=0.119, centered at Z=−0.083 behind the actor origin. These values describe the seat only, not the full sling or the space it sweeps. Keep loose gear above the visible saddle and out of the fork/strap path. Don't place bulk behind the hips or ahead of hanging toes without checking the actual shot. Main clearances to inspect: feet versus the platform; tail versus the saddle; ears/hats versus fork tips; and hand/prop versus the moving cradle. Look at the front and a close side angle in the real app with low, medium, and high draw, upward and downward aim, and a release. A fit in a staged lobby pose is not proof of a fit in flight or dig.

## Blender checks before shipping

1. **Start with the real rig when weighting an overlay.** Import a legally obtained Classic reference, keep a locked source collection, and author only your added geometry. Do not put duplicate body meshes, proprietary textures, or stock animations into your pack.
2. **Prototype rigid first.** Put the pivot where the backing plate meets the gopher, where a handle sits in the paw, or under a freestanding prop. If it needn't deform, a single mount and tiny test model are easier to verify than a skin.
3. **Weight cloth intentionally.** Transfer weights from nearby body surfaces as a starting point. Check shoulder and elbow blending by hand. Leave room near the cheeks and digging claws; a coat fitting at rest can pinch during PullBack or interpenetrate on landing. Check near the eyelids for any head accessory.
4. **Export a selected GLB with embedded PNG textures.** Use glTF metallic/roughness materials and a reasonable texture budget. Bake incompatible shader nodes to textures if needed. No external files, data URIs, cameras, or helper meshes. The current validator disallows Draco; don't turn on Blender's Draco option. Use plain GLB by default. The runtime supports Meshopt and quantization only within its validation budgets.
5. **Test data and visuals separately.** Run the template validator, then import via **My Gopher → Packs** and orbit front, side, and rear. Open the resulting pack in the real game, confirm the preview reads at phone size, and test the active pose for any feature the game currently applies. A syntactically valid file can still be visually wrong or unsupported in a particular game surface.

This reference documents existing assets and mounts. Pack v1 is declarative; no launcher class, replacement fork mesh, custom mount bone system, script execution, or change to launch physics is implied by the art dimensions.
