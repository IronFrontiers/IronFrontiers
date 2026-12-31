# Game design

Original portrait-first mobile industrial automation sandbox. Core loop: extract, process, distribute, sell, reinvest and research. Start as a small industrial operator with limited capital. First economic vertical slice: iron ore -> belt -> local depot; add smelting as a value-added alternative.

## World
Natural, immutable terrain with simplified elevation, grasslands, hills, cliffs, trees, forests, rivers, lakes and readable resource deposits. Large-scale terrain editing is out of scope. Limited local grading or vegetation clearance may be introduced later; exact rules remain undecided. Building occupancy is separate from terrain. Resource extraction changes resource availability, not ground geometry. Nature provides visual identity and spatial planning constraints. Provisional design: discrete elevation levels, buildable plateaus, water and cliffs blocking ordinary construction; forest clearance and cross-elevation logistics rules require separate design decisions. Maintain legibility on portrait screens.

## Economy and progression
External distribution centres and ports are goods sinks: accepted deliveries consume inventory and award money and/or technology points. Start with a nearby local depot; larger regional and export terminals give geography a purpose. Money funds expansion; technology points unlock capabilities. Initially use fixed item prices and explicit receiving capacity. Reject unsupported goods without consuming them. Prices, starting capital, research thresholds, contracts and market dynamics remain provisional. Progression from local extraction to regional logistics and global export is a design direction, not a fixed tier system.

## Visual identity
Fixed 2:1 isometric projection, stylized geometric machinery, restrained industrial palette and clear item movement. Prioritize silhouettes, directional markings and readable resource icons over decorative detail. Never rely on color alone for meaning. Original art and names only; no Factorio assets or code.

## Portrait-first UX
Portrait is the primary design and acceptance target; landscape is optional. Keep the world as the main interaction surface. Compact resource/status header, bottom thumb-accessible construction toolbar, contextual bottom sheets instead of permanent side panels. Pan and pinch; explicit build/inspect modes, placement previews, rotation and cancel controls. Account for iOS safe areas and dynamic viewport height. Target touch areas of at least 44 CSS pixels. Avoid dense permanent overlays and horizontal scrolling. Validate at 320, 375, 390 and 430 CSS-pixel viewport widths; test on real iPhone before release.

Combat, multiplayer and monetization are out of scope for the first release.
