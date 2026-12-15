# Wave 01 evidence

Authoring isolate results: 15/15 passed. These are direct function fixtures, not Node or browser CI.

- PASS: sample schema
- PASS: bounds reject
- PASS: blocked movement
- PASS: cardinal movement
- PASS: quest once
- PASS: battle victory
- PASS: reward once
- PASS: editor protects spawn
- PASS: editor immutability
- PASS: invalid event reference
- PASS: reject executable event kind
- PASS: roundtrip
- PASS: deterministic replay
- PASS: runtime snapshot isolation
- PASS: import limit

Node CI: NOT_RUN at authoring time. Browser manual/E2E: NOT_RUN. Native builds: NOT_RUN. No FPS evidence. No final phase acceptance; 10 initial phase implementations, 90 planned. No merge.
