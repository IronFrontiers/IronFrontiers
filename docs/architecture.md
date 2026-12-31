# Architecture

## Boundaries
`core` owns pure coordinate and timing primitives. `simulation` owns authoritative game state and deterministic ticks. `world` owns terrain and occupancy. `logistics`, `production`, and `energy` own domain rules. `rendering` consumes read-only snapshots, never mutates simulation. `input` converts gestures to commands; `ui` presents state. `persistence` owns versioned saves. `app` composes adapters. Dependencies point inward; domain modules never import DOM, storage or rendering.

## Contracts
Grid coordinates are integer Cartesian pairs. Isometric projection is presentation only. Start with 32x32 chunks and 20 simulation ticks/second. Use integer quantities and stable processing order; seeded randomness only. Commands apply on tick boundaries. Reject invalid placement atomically. Save schema version is separate from application version. No offline progression until explicitly designed.

## Performance and safety
Render visible chunks only; cap catch-up after background suspension. Measure frame time and memory on real iPhone hardware. Start single-threaded; move simulation behind a worker message boundary after profiling. Use IndexedDB with transactional writes and migration tests. Service worker activation must not mix incompatible assets. Do not store credentials in client code.
