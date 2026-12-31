# Game design

Original portrait-first mobile industrial automation sandbox. Core loop: extract ore, transport, smelt, manufacture, expand. First vertical slice: iron ore -> belt -> furnace -> storage.

## World
Flat, immutable terrain with readable resource deposits. No elevation, terraforming, digging, terrain painting or terrain editing. Building occupancy is separate from terrain. Resource extraction changes resource availability, not ground geometry. Complexity comes from industrial systems rather than landscape manipulation.

## Visual identity
Fixed 2:1 isometric projection, stylized geometric machinery, restrained industrial palette and clear item movement. Prioritize silhouettes, directional markings and readable resource icons over decorative detail. Never rely on color alone for meaning. Original art and names only; no Factorio assets or code.

## Portrait-first UX
Portrait is the primary design and acceptance target; landscape is optional. Keep the world as the main interaction surface. Compact resource/status header, bottom thumb-accessible construction toolbar, contextual bottom sheets instead of permanent side panels. Pan and pinch; explicit build/inspect modes, placement previews, rotation and cancel controls. Account for iOS safe areas and dynamic viewport height. Target touch areas of at least 44 CSS pixels. Avoid dense permanent overlays and horizontal scrolling. Validate at 320, 375, 390 and 430 CSS-pixel viewport widths; test on real iPhone before release.

Combat, multiplayer and monetization are out of scope for the first release.
