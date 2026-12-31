# Architecture

## Boundaries
`core` owns pure coordinate and timing primitives. `simulation` owns authoritative game state and deterministic ticks. `world` owns immutable terrain, resource availability and independent building occupancy. `logistics`, `production`, and `energy` own domain rules. `rendering` consumes read-only snapshots, never mutates simulation. `input` converts gestures to commands; `ui` presents state. `persistence` owns versioned saves. `app` composes adapters. Dependencies point inward; domain modules never import DOM, storage or rendering.

## Contracts
Grid coordinates are integer Cartesian pairs. Isometric projection is presentation only. Start with 32x32 chunks and 20 simulation ticks/second. Terrain is immutable and includes simplified elevation, surface type, water and natural vegetation metadata. Proposed discrete integer elevation levels are stored per tile; grid addressing remains two-dimensional. Rendering and hit testing account for elevation and occlusion. No unrestricted terrain editing or dynamic terrain meshes. Optional limited terrain changes must be represented as sparse, validated overrides of immutable generated terrain; implementation deferred. Construction eligibility and connectivity are explicit domain rules; bridge, ramp and vegetation removal mechanics remain undecided. Seeded generation must produce coherent rivers and forests across chunk boundaries. Resource depletion and occupancy are mutable state independent of terrain. Use integer quantities and stable processing order; seeded randomness only. Commands apply on tick boundaries. Reject invalid placement atomically. Save schema version is separate from application version. No offline progression until explicitly designed.

## Economy
Introduce an economy domain for sink acceptance, integer currency and technology balances, and transaction records. An accepted delivery consumes inventory and credits rewards atomically on a simulation tick; rejected deliveries leave state unchanged. External buyers do not accumulate physical goods. Persist balances and relevant sink state with the simulation. Start with deterministic fixed-price rules; dynamic markets are deferred.

## Presentation
Portrait-first responsive viewport; account for iOS safe areas, dynamic viewport sizing and device pixel ratio. World rendering and hit testing must share a camera transform. Keep HUD and bottom sheets independent of world coordinates. Use simple stylized assets, accessible touch targets and stable visual layering. Landscape is optional.

## Performance and safety
Render visible chunks only; cap catch-up after background suspension. Measure frame time and memory on real iPhone hardware. Start single-threaded; move simulation behind a worker message boundary after profiling. Use IndexedDB with transactional writes and migration tests. Service worker activation must not mix incompatible assets. Do not store credentials in client code.
