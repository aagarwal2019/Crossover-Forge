import React, { useState, useMemo, useRef, useEffect } from "react";
import { Search, X, Shuffle, Users, Sparkles, Plus, Zap } from "lucide-react";

/* ---------------------------------------------------------
   DATA
--------------------------------------------------------- */

const ROSTER = [
  { id: 1, name: "Spider-Man", real: "Peter Parker", team: "Avengers", power: "Wall-crawling, spider-sense", first: "Amazing Fantasy #15", accent: "red" },
  { id: 2, name: "Iron Man", real: "Tony Stark", team: "Avengers", power: "Powered armor, tech genius", first: "Tales of Suspense #39", accent: "gold" },
  { id: 3, name: "Captain America", real: "Steve Rogers", team: "Avengers", power: "Peak human strength, vibranium shield", first: "Captain America Comics #1", accent: "blue" },
  { id: 4, name: "Thor", real: "Thor Odinson", team: "Avengers", power: "Storm magic, Mjolnir", first: "Journey Into Mystery #83", accent: "gold" },
  { id: 5, name: "Hulk", real: "Bruce Banner", team: "Avengers", power: "Gamma-fueled strength", first: "The Incredible Hulk #1", accent: "green" },
  { id: 6, name: "Black Widow", real: "Natasha Romanoff", team: "Avengers", power: "Espionage, combat mastery", first: "Tales of Suspense #52", accent: "black" },
  { id: 7, name: "Hawkeye", real: "Clint Barton", team: "Avengers", power: "Master marksman", first: "Tales of Suspense #57", accent: "violet" },
  { id: 8, name: "Doctor Strange", real: "Stephen Strange", team: "Avengers", power: "Sorcery, mysticism", first: "Strange Tales #110", accent: "violet" },
  { id: 9, name: "Black Panther", real: "T'Challa", team: "Avengers", power: "Vibranium suit, enhanced senses", first: "Fantastic Four #52", accent: "black" },
  { id: 10, name: "Captain Marvel", real: "Carol Danvers", team: "Avengers", power: "Energy projection, flight", first: "Marvel Super-Heroes #13", accent: "gold" },
  { id: 11, name: "Wolverine", real: "Logan", team: "X-Men", power: "Regeneration, adamantium claws", first: "Incredible Hulk #180", accent: "gold" },
  { id: 12, name: "Storm", real: "Ororo Munroe", team: "X-Men", power: "Weather manipulation", first: "Giant-Size X-Men #1", accent: "blue" },
  { id: 13, name: "Cyclops", real: "Scott Summers", team: "X-Men", power: "Optic force blasts", first: "X-Men #1", accent: "red" },
  { id: 14, name: "Jean Grey", real: "Jean Grey", team: "X-Men", power: "Telepathy, telekinesis", first: "X-Men #1", accent: "green" },
  { id: 15, name: "Deadpool", real: "Wade Wilson", team: "X-Force", power: "Regeneration, chaos", first: "New Mutants #98", accent: "red" },
  { id: 16, name: "Scarlet Witch", real: "Wanda Maximoff", team: "Avengers", power: "Reality-warping hexes", first: "X-Men #4", accent: "red" },
  { id: 17, name: "Vision", real: "Vision", team: "Avengers", power: "Density control, solar beam", first: "Avengers #57", accent: "green" },
  { id: 18, name: "Ant-Man", real: "Scott Lang", team: "Avengers", power: "Size manipulation", first: "Marvel Premiere #47", accent: "red" },
  { id: 19, name: "Wasp", real: "Janet van Dyne", team: "Avengers", power: "Size manipulation, bio-stings", first: "Tales to Astonish #44", accent: "gold" },
  { id: 20, name: "Falcon", real: "Sam Wilson", team: "Avengers", power: "Wing-pack flight, tactics", first: "Captain America #117", accent: "red" },
  { id: 21, name: "Winter Soldier", real: "Bucky Barnes", team: "Avengers", power: "Bionic arm, black-ops training", first: "Captain America Comics #1", accent: "blue" },
  { id: 22, name: "Star-Lord", real: "Peter Quill", team: "Guardians", power: "Element gun, leadership", first: "Marvel Preview #4", accent: "red" },
  { id: 23, name: "Gamora", real: "Gamora", team: "Guardians", power: "Master assassin", first: "Strange Tales #180", accent: "green" },
  { id: 24, name: "Rocket Raccoon", real: "Rocket", team: "Guardians", power: "Weapons engineering", first: "Marvel Preview #7", accent: "gold" },
  { id: 25, name: "Groot", real: "Groot", team: "Guardians", power: "Regenerating plant physiology", first: "Tales to Astonish #13", accent: "green" },
  { id: 26, name: "Daredevil", real: "Matt Murdock", team: "Defenders", power: "Radar sense, acrobatics", first: "Daredevil #1", accent: "red" },
  { id: 27, name: "Jessica Jones", real: "Jessica Jones", team: "Defenders", power: "Super-strength, flight", first: "Alias #1", accent: "violet" },
  { id: 28, name: "Luke Cage", real: "Carl Lucas", team: "Defenders", power: "Unbreakable skin, strength", first: "Luke Cage, Hero for Hire #1", accent: "gold" },
  { id: 29, name: "Ms. Marvel", real: "Kamala Khan", team: "Avengers", power: "Polymorph embiggening", first: "Captain Marvel #14", accent: "red" },
  { id: 30, name: "Moon Knight", real: "Marc Spector", team: "Defenders", power: "Lunar-empowered combat", first: "Werewolf by Night #32", accent: "black" },
];

const VILLAINS = ["Thanos", "Loki", "Doctor Doom", "Magneto", "Green Goblin", "Ultron", "Red Skull", "Kingpin", "Mystique", "Kang the Conqueror", "Galactus", "Apocalypse"];
const LOCATIONS = ["Sokovia", "Latveria", "the Negative Zone", "Asgard", "Wakanda", "Knowhere", "the Sanctum Sanctorum", "the Savage Land", "Genosha", "the Quantum Realm", "the Kyln", "Attilan"];
const MACGUFFINS = ["a fractured Cosmic Cube shard", "a corrupted Infinity Stone echo", "a rogue Life Model Decoy army", "an ancient Celestial engine", "a temporal anomaly device", "a stolen S.H.I.E.L.D. vault", "a sentient techno-organic virus", "a reality-warping Nexus fragment"];
const TWISTS = [
  "one of their own has secretly been replaced by a shape-shifting double",
  "the villain's plan requires sacrificing the very city they came to save",
  "an old ally is revealed to be working both sides of the conflict",
  "the team's only way to win means breaking their deepest personal code",
  "the threat isn't the villain at all, but what defeating them will unleash",
  "the team has forty-eight hours before the effect becomes permanent",
];
const VERBS = ["converge on", "are ambushed in", "race against time across", "wake up scattered across", "are drawn into a trap in"];
const ACCENTS = {
  red: "#E63329", gold: "#F4C430", blue: "#1B3A93", green: "#1F7A4D", black: "#141414", violet: "#6D28D9",
};

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function pickN(arr, n) {
  const copy = [...arr];
  const out = [];
  while (out.length < n && copy.length) {
    out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
  }
  return out;
}

/* ---------------------------------------------------------
   AVATAR
--------------------------------------------------------- */
function Avatar({ member, size = 56 }) {
  const color = ACCENTS[member.accent];
  const initials = member.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(${color} 0%, ${color} 55%, #F2ECDD00 56%), repeating-radial-gradient(circle at 30% 30%, ${color}22 0, ${color}22 2px, transparent 2px, transparent 6px)`,
        border: "3px solid #141414",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        boxShadow: "2px 2px 0 #141414",
      }}
    >
      <span
        style={{
          fontFamily: "'Anton', sans-serif",
          color: "#F2ECDD",
          fontSize: size * 0.34,
          letterSpacing: "0.02em",
          textShadow: "1px 1px 0 #141414",
        }}
      >
        {initials}
      </span>
    </div>
  );
}

/* ---------------------------------------------------------
   MAIN
--------------------------------------------------------- */
export default function CrossoverForge() {
  const [query, setQuery] = useState("");
  const [team, setTeam] = useState([]);
  const [event, setEvent] = useState(null);
  const [notice, setNotice] = useState(null);
  const [issueNo] = useState(() => Math.floor(Math.random() * 300) + 1);
  const revealRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ROSTER;
    return ROSTER.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.real.toLowerCase().includes(q) ||
        c.team.toLowerCase().includes(q)
    );
  }, [query]);

  const addMember = (c) => {
    if (team.find((m) => m.id === c.id) || team.length >= 6) return;
    setTeam([...team, c]);
  };
  const removeMember = (id) => setTeam(team.filter((m) => m.id !== id));

  // Persistence: load saved team on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem("cf:team");
      if (raw) {
        const ids = JSON.parse(raw);
        if (Array.isArray(ids) && ids.length) {
          const loaded = ids.map((id) => ROSTER.find((r) => r.id === id)).filter(Boolean);
          if (loaded.length) setTeam(loaded);
        }
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // Persist team changes
  useEffect(() => {
    try {
      localStorage.setItem("cf:team", JSON.stringify(team.map((t) => t.id)));
    } catch (e) {
      // ignore
    }
  }, [team]);

  const clearTeam = () => {
    setTeam([]);
    setEvent(null);
    try {
      localStorage.removeItem("cf:team");
    } catch (e) {}
    setNotice("Team cleared");
    setTimeout(() => setNotice(null), 1400);
  };

  const copySynopsis = async () => {
    if (!event) return;
    try {
      await navigator.clipboard.writeText(`${event.title}\n\n${event.synopsis}`);
      setNotice("Synopsis copied to clipboard");
      setTimeout(() => setNotice(null), 1400);
    } catch (e) {
      setNotice("Copy failed");
      setTimeout(() => setNotice(null), 1400);
    }
  };

  const generateEvent = () => {
    if (team.length < 2) return;
    const villain = pick(VILLAINS);
    const location = pick(LOCATIONS);
    const macguffin = pick(MACGUFFINS);
    const twist = pick(TWISTS);
    const verb = pick(VERBS);
    const names = team.map((m) => m.name);
    const leadIn = names.length > 2
      ? `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`
      : names.join(" and ");

    const titleWord = pick(["SIEGE", "FRACTURE", "RECKONING", "CONVERGENCE", "FALLOUT", "ECLIPSE", "UPRISING", "BREACH"]);
    const title = `${titleWord} AT ${location.toUpperCase().replace("THE ", "")}`;

    const synopsis = `When ${villain} unearths ${macguffin} in ${location}, the fallout ${verb} ${location}. ${leadIn} ${
      names.length > 1 ? "are" : "is"
    } pulled into the crisis before they're ready — and partway through, ${twist}. With ${location} on the brink, the team has one shot to stop ${villain} before the damage can't be undone.`;

    setEvent({ title, villain, location, macguffin, synopsis, cast: names });
    setTimeout(() => revealRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  return (
    <div
      style={{
        fontFamily: "'Space Grotesk', sans-serif",
        background: "#F2ECDD",
        minHeight: "100%",
        color: "#141414",
        backgroundImage:
          "radial-gradient(#14141414 1px, transparent 1px)",
        backgroundSize: "14px 14px",
      }}
      className="p-4 md:p-8"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Space+Grotesk:wght@400;500;700&family=IBM+Plex+Mono:wght@500;600&display=swap');
      `}</style>

      {/* MASTHEAD */}
      <div className="max-w-5xl mx-auto mb-6">
        <div className="flex items-baseline justify-between border-b-4 pb-2" style={{ borderColor: "#141414" }}>
          <h1
            style={{ fontFamily: "'Anton', sans-serif", letterSpacing: "0.02em" }}
            className="text-4xl md:text-6xl"
          >
            CROSSOVER <span style={{ color: "#E63329" }}>FORGE</span>
          </h1>
          <span
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            className="text-xs md:text-sm font-semibold hidden sm:block"
          >
            ISSUE #{issueNo} · TEAM &amp; EVENT BUILDER
          </span>
        </div>
        <p className="mt-2 text-sm md:text-base opacity-80 max-w-2xl">
          Assemble a roster, then forge an original crossover event built around exactly who you picked.
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-6">
        {/* ROSTER */}
        <div className="md:col-span-3">
          <div className="flex items-center gap-2 mb-3">
            <Search size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search characters or teams…"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                border: "2px solid #141414",
                background: "#fff",
              }}
              className="w-full px-3 py-2 rounded outline-none text-sm"
            />
          </div>
          <div
            className="grid grid-cols-2 sm:grid-cols-3 gap-3 overflow-y-auto pr-1"
            style={{ maxHeight: 480 }}
          >
            {filtered.map((c) => {
              const already = team.find((m) => m.id === c.id);
              return (
                <button
                  key={c.id}
                  onClick={() => addMember(c)}
                  disabled={!!already || team.length >= 6}
                  style={{
                    border: "2px solid #141414",
                    background: already ? "#14141410" : "#fff",
                    opacity: team.length >= 6 && !already ? 0.4 : 1,
                    textAlign: "left",
                  }}
                  className="rounded p-2 flex items-center gap-2 hover:-translate-y-0.5 transition-transform"
                >
                  <Avatar member={c} size={40} />
                  <div className="min-w-0">
                    <div className="text-sm font-bold truncate">{c.name}</div>
                    <div
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                      className="text-[10px] opacity-60 truncate"
                    >
                      {c.team}
                    </div>
                  </div>
                  {!already && (
                    <Plus size={16} className="ml-auto opacity-40 flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* TEAM PANEL */}
        <div className="md:col-span-2">
          <div
            style={{ border: "2px solid #141414", background: "#fff" }}
            className="rounded p-4 sticky top-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <Users size={18} />
              <h2 style={{ fontFamily: "'Anton', sans-serif" }} className="text-xl">
                YOUR TEAM
              </h2>
              <span
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                className="ml-auto text-xs opacity-60"
              >
                {team.length}/6
              </span>
              <button onClick={clearTeam} className="ml-2 text-xs opacity-60 hover:opacity-90" style={{border: '1px solid #141414', background: '#fff', padding: '4px 8px', borderRadius: 6}}>CLEAR</button>
            </div>

            {team.length === 0 && (
              <p className="text-sm opacity-60 mb-4">
                Tap characters from the roster to recruit them. Pick at least 2 to forge an event.
              </p>
            )}

            <div className="flex flex-col gap-2 mb-4">
              {team.map((m) => (
                <div
                  key={m.id}
                  style={{ border: "1.5px solid #141414" }}
                  className="rounded p-2 flex items-center gap-2"
                >
                  <Avatar member={m} size={36} />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold truncate">{m.name}</div>
                    <div
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                      className="text-[10px] opacity-60 truncate"
                    >
                      {m.power}
                    </div>
                  </div>
                  <button onClick={() => removeMember(m.id)} className="opacity-50 hover:opacity-100">
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={generateEvent}
              disabled={team.length < 2}
              style={{
                fontFamily: "'Anton', sans-serif",
                background: team.length < 2 ? "#14141440" : "#E63329",
                color: "#F2ECDD",
                letterSpacing: "0.03em",
                boxShadow: team.length < 2 ? "none" : "3px 3px 0 #141414",
                border: "2px solid #141414",
              }}
              className="w-full py-3 rounded text-lg flex items-center justify-center gap-2 transition-all active:translate-x-0.5 active:translate-y-0.5"
            >
              <Sparkles size={18} />
              FORGE CROSSOVER EVENT
            </button>
            {team.length < 2 && (
              <p className="text-[11px] opacity-50 mt-2 text-center">Need at least 2 team members</p>
            )}
          </div>
        </div>
      </div>

      {/* EVENT REVEAL */}
      {event && (
        <div ref={revealRef} className="max-w-5xl mx-auto mt-10">
          <div
            style={{
              border: "3px solid #141414",
              background: "#141414",
              boxShadow: "6px 6px 0 #E63329",
            }}
            className="rounded p-5 md:p-8 relative overflow-hidden"
          >
            {/* corner burst */}
            <div
              style={{
                position: "absolute",
                top: -20,
                right: -20,
                width: 110,
                height: 110,
                background: "#F4C430",
                transform: "rotate(20deg)",
                clipPath:
                  "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
              }}
            />
            <span
              style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#F4C430" }}
              className="text-xs tracking-widest"
            >
              ISSUE #{issueNo} · ONE-SHOT EVENT
            </span>
            <h2
              style={{
                fontFamily: "'Anton', sans-serif",
                color: "#F2ECDD",
                letterSpacing: "0.01em",
                lineHeight: 1.02,
              }}
              className="text-3xl md:text-5xl mt-2 mb-4 max-w-xl"
            >
              {event.title}
            </h2>

            <p
              style={{ color: "#F2ECDD", opacity: 0.92 }}
              className="text-sm md:text-base leading-relaxed max-w-2xl mb-5"
            >
              {event.synopsis}
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {team.map((m) => (
                <div
                  key={m.id}
                  style={{ border: "1.5px solid #F2ECDD55" }}
                  className="flex items-center gap-2 rounded-full pr-3 pl-1 py-1"
                >
                  <Avatar member={m} size={28} />
                  <span
                    style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#F2ECDD" }}
                    className="text-xs"
                  >
                    {m.name}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{ borderTop: "1px dashed #F2ECDD55", color: "#F2ECDD99", fontFamily: "'IBM Plex Mono', monospace" }}
              className="pt-3 text-[11px] flex flex-wrap gap-x-6 gap-y-1"
            >
              <span>VILLAIN: {event.villain}</span>
              <span>LOCATION: {event.location.replace(/^the /i, "").toUpperCase()}</span>
              <span>MACGUFFIN: {event.macguffin}</span>
            </div>

            <button
              onClick={generateEvent}
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                color: "#F4C430",
                border: "1.5px solid #F4C43055",
              }}
              className="mt-5 flex items-center gap-2 text-xs px-3 py-2 rounded hover:bg-white/5"
            >
              <Shuffle size={14} /> RE-ROLL WITH SAME TEAM
            </button>
            <div className="flex items-center gap-2 mt-3">
              <button onClick={copySynopsis} style={{fontFamily: "'IBM Plex Mono', monospace", color: "#F2ECDD", border: '1px solid #F2ECDD33'}} className="flex items-center gap-2 text-xs px-3 py-2 rounded hover:bg-white/5"><Sparkles size={12} /> COPY SYNOPSIS</button>
              {notice && <span style={{fontFamily: "'IBM Plex Mono', monospace", color: '#F2ECDD', opacity: 0.9}} className="text-xs">{notice}</span>}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto mt-8 flex items-center gap-2 opacity-50 text-xs" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
        <Zap size={12} />
        <span>Character data is a curated reference set · story text is generated fresh each time, not reproduced from any comic.</span>
      </div>
    </div>
  );
}
