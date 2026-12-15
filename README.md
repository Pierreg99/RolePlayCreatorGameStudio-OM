<div align="center">

<img src="assets/banner.svg" alt="Roleplay Creator Ultra" width="100%">

[**START STUDIO**](#quick-start) · [**ROADMAP**](docs/ROADMAP.md) · [**MASTERCLASS DE**](docs/masterclass/DE.md) · [**MASTERCLASS EN**](docs/masterclass/EN.md)

</div>

# ROLEPLAY CREATOR ULTRA

Build your own RPG worlds. Independent game studio and deterministic runtime. Wave 01 is a source-level browser MVP, not a finished RPG Maker replacement.

| World | Character | Battle | Quest | Database | Runtime |
|---|---|---|---|---|---|
| <img src="assets/icons/world.svg" width="48" alt="world"> | <img src="assets/icons/character.svg" width="48" alt="character"> | <img src="assets/icons/battle.svg" width="48" alt="battle"> | <img src="assets/icons/quest.svg" width="48" alt="quest"> | <img src="assets/icons/database.svg" width="48" alt="database"> | <img src="assets/icons/runtime.svg" width="48" alt="runtime"> |

## Quick start

Requires Python 3 for a local static HTTP server (or another static server); Node 22+ for tests. No npm dependencies.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/studio/ . Playtest: use arrow controls, walk to event tile, Interact, Attack when fighting. Edit tiles and stats; export JSON or save locally. Sample: elder (4,4), guardian (6,4), chest (9,4).

```sh
npm test
```

## Evidence and scope

[Architecture and module matrix](docs/ARCHITECTURE.md) · [Wave 01 evidence](docs/evidence/WAVE-01.md) · [Integration gates](docs/INTEGRATION.md) · [Agent contract](AGENTS.md). CI and browser behavior require actual verification. No published release, no native build, no external API costs.
