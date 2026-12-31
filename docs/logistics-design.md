# Logistics design

Status: provisional design, not implementation.

## Throughput
Single logical item stream per belt initially (visual lane count undecided). MK I–V: 60, 120, 240, 480, 960 items/minute. Proposed mine: 60 ore/min; smelter: 30 ore/min, 1:1 plate recipe. Capacity is per belt segment and shared across item types, never per connection. Travel latency and finite segment buffers are independent of throughput. At 20 Hz use integer rate accumulators with denominator 1200 ticks/minute; cap stored transfer credit to prevent bursts after idle periods. No item creation from rounding.

## Junctions
Splitter: one input, two or three outputs; deterministic round-robin among eligible outputs; skip blocked outputs. Merger: two or three inputs, one output; fair round-robin among eligible inputs; output capacity is shared. Junctions have explicit port directions, finite buffers and aggregate tier capacity. No instantaneous item movement across multiple segments in a tick. Advanced filters and priority ports deferred.

## Backpressure
Full downstream buffers prevent transfers; machines stop producing when their output buffer is full. Sinks have explicit receiving capacity. A delivery consumes exactly one accepted item and credits its reward atomically. Use snapshot-based transfer proposals and deterministic conflict resolution; commit each item transfer once. Persist arbitration cursor, buffers, progress and rate state.

## Acceptance tests
- 60/min mine feeds two 30/min furnaces through a splitter; each receives 30/min after warmup.
- Two 60/min inputs merging into a 60/min belt deliver at most 60/min combined; neither eligible input starves.
- Blocked splitter output redirects to available output within its capacity.
- Full downstream buffer causes upstream congestion without loss or duplication.
- Mixed item types share throughput and preserve per-stream FIFO ordering.
- Faster belts do not raise machine production rate.
- Save/reload preserves in-flight goods, fairness and rate accumulators.
- Test loops, chunk boundaries and deterministic replay; profile large networks separately.
