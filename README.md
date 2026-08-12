# Crossover Forge

A Marvel-themed team builder and crossover event generator. Recruit characters into a squad, then forge an original crossover event synopsis built around exactly who you picked.

Built as a single-file React component (`crossover_forge.jsx`).

## Features

- **Roster & search** — browse 30 Marvel characters (Avengers, X-Men, Guardians of the Galaxy, Defenders) with name/team/power info; filter by name, real name, or team.
- **Team builder** — recruit up to 6 characters into your team; remove anyone at any time.
- **Crossover event generator** — once you have 2+ teammates, generate a comic-style "event issue": a title, a villain, a location, a MacGuffin, a twist, and a synopsis written fresh around your specific roster.
- **Re-roll** — regenerate a new event with the same team without rebuilding your roster.
- Comic-book visual style: halftone textures, bold ink outlines, monogram avatars color-coded per character, and an "issue cover" reveal panel.

## How it works

- **Character data** is a small curated local dataset (name, real name, team, power, first appearance, accent color) — no API calls required, so the app works instantly with zero setup.
- **Event text** is generated at runtime by randomly combining villains, locations, MacGuffins, and twist templates into a synopsis. Nothing is copied from actual comics — every synopsis is original text assembled from templates.

## Running it

This is a React component. It has a single default export, `CrossoverForge`, with no required props.

**Dependencies:**

- `react`
- `lucide-react` (icons: `Search`, `X`, `Shuffle`, `Users`, `Sparkles`, `Plus`, `Zap`)
- Tailwind CSS (core utility classes only — layout/spacing; colors and fonts are set via inline styles)

```jsx
import CrossoverForge from "./crossover_forge.jsx";

export default function App() {
  return <CrossoverForge />;
}
```

Fonts (Anton, Space Grotesk, IBM Plex Mono) load from Google Fonts via an `@import` in the component's own `<style>` block, so no extra font setup is needed.

## Extending

**Add more characters** — append objects to the `ROSTER` array at the top of the file:

```js
{ id: 31, name: "Iron Fist", real: "Danny Rand", team: "Defenders", power: "Chi-powered fist", first: "Marvel Premiere #15", accent: "gold" }
```

`accent` must be one of the keys in the `ACCENTS` map (`red`, `gold`, `blue`, `green`, `black`, `violet`) or you can add new colors there.

**Add more event variety** — extend any of these arrays: `VILLAINS`, `LOCATIONS`, `MACGUFFINS`, `TWISTS`, `VERBS`. More entries = more varied generated events.

**Change team size limit** — search for `team.length >= 6` and the related checks, and adjust the number.

### Wiring up the real Marvel API

Right now the app uses local data only. To pull live data from the [Marvel Comics API](https://developer.marvel.com/):

1. Get a free public/private key pair from the Marvel developer portal.
2. Marvel's API requires every request to include a timestamp, your public key, and an MD5 hash of `timestamp + privateKey + publicKey`. This hash can be computed client-side in the browser, but it means your private key would live in the page — fine for personal/local use, not for anything you deploy publicly.
3. Add an API key input panel, compute the hash with an MD5 implementation, and call endpoints like:
   - `GET /v1/public/characters?nameStartsWith=...` to replace or supplement `ROSTER`
   - `GET /v1/public/characters/{id}/comics` to pull real comic appearances into the event synopsis

## Notes

- Character names, powers, and comic first-appearances are factual reference info.
- No Marvel artwork, logos, or trademarked imagery is used — avatars are abstract monogram/color designs.
- Generated event synopses are original text, not excerpts from or paraphrases of actual Marvel storylines.

## License

MIT (or your choice — add a LICENSE file).
