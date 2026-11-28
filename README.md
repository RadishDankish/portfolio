# Danish.exe — Player One Portfolio

A retro-arcade portfolio with an explorable pixel-art world: React 19 + TypeScript + Vite 7 + Tailwind CSS 4 + Framer Motion. No game framework — the Devverse is a custom canvas engine (`src/game/world/`) with React owning all UI.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run test:engine  # headless engine tests (movement, collision, interaction, gating)
```

## Structure

- **Portfolio first**: Start → Character Select → Skill Tree → Quest Log (all projects) → Research Lab (research experience) → Campaign → **Devverse (optional world)** → Debug Console → Continue
- All content exists in the normal scrollable portfolio. The Devverse is a themed optional layer; nothing is locked behind playing it.
- Deep links: `#/devverse`, `#/projects`, `#/terminal`, etc. (nav clicks update the hash)

## The Devverse

- Compact tilemap (64×46) with 5 zones: Neural Lab, Build District, Agent Factory, The Arcade, The Rooftop
- WASD / arrow keys to move, `E` to interact, tap/click the map to walk there, virtual D-pad + `E` button on touch
- AABB collision, zone discovery, fast travel, minimap, camera follow
- Every interactable opens a dossier: projects (11: nine Build District buildings plus two agent pods in the Agent Factory), research (3), concept notes (5), info terminals, and a hidden secret room unlocked after discovering all 5 zones
- Engine pauses when off-screen or when the tab is hidden; respects `prefers-reduced-motion`

## Content

Everything lives in `src/data/portfolio.ts`:

- `projects` + `questDocs` — quests with dossier fields (problem, approach, architecture, contributions, results, links)
- `researchDocs` — research dossiers (retina model, diffusion E-field, age CV pipeline), shown in the Research Lab section and the Neural Lab
- `conceptDocs` — Agent Factory concept notes (labeled "CONCEPT NOTE — NOT A PROJECT")
- `secretDoc` — hidden-room content
- `coins`, `achievements`, `worldZones` — collectibles and game state
- `interactables` in `src/game/world/worldData.ts` — world objects and what they open (`FACTORY_QUEST_IDS` picks which projects become Agent Factory pods; the district fits nine buildings)
- `terminalCommands` + `terminalAliases` — debug console commands (`help`, `about`, `skills`, `stack`, `projects`, `research`, `timeline`, `stats`, `achievements`, `resume`, `contact`, `clear`) and their aliases

## Notes

- Sound is **muted by default**; toggle in the HUD (`SOUND ON/OFF`)
- The boot screen shows on every load and continues on its own about a second after loading (click or any key skips it)
- Cabinet #3 is an "out of order" teaser for the next playable experiment
- Engine logic is verified by `npm run test:engine`
