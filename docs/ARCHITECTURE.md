# Wave 01 architecture

Dependency-free ES modules, HTML and CSS are the provisional baseline. Rust/WASM and native renderer decisions require compatibility tests. Core is independent of DOM; runtime uses deterministic discrete turns rather than a real-time simulation loop. Browser adapter uses textContent, explicit event kinds, bounded project validation and CSP. No external API or plugin execution. Storage is browser local; do not treat as secure storage. No multiplayer or native build.

## Module matrix

| Module | Scope |
|---|---|
| World Studio | tile editing |
| 3D Studio | planned |
| Character Forge | name/HP/attack |
| Battle Engine | single enemy turn-based combat |
| Story Forge | planned |
| Dialogue Studio | single text event |
| Visual Scripting | planned |
| NPC Intelligence | planned |
| Quest Engine | quest flags only |
| Inventory Studio | item collection |
| Economy Engine | item value data only |
| World Simulation | planned |
| RPG Database | item list/add |
| Audio Studio | planned |
| Cinematic Studio | planned |
| Multiplayer Engine | planned |
| UI Designer | planned |
| Plugin Forge | planned |
| Debug Center | runtime tests, no debugger |
| Export Center | JSON only |

## Acceptance

Core fixtures executed in the authoring JavaScript isolate against the same function definitions written to src/core.mjs. Node test files generated from these fixtures; Node CI and browser interaction NOT_RUN at authoring time. No FPS measured; native platforms NOT_RUN. Integration adapters are not implemented. Next: verify CI, browser UI, scene transitions, map editor undo and import negative cases.
