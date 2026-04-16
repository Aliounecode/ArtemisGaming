import { useState, useCallback } from "react";

const COLORS = {
  bg: "#0a0a0f",
  bgCard: "#12121a",
  bgCardHover: "#1a1a26",
  gold: "#f5c842",
  goldLight: "#ffd96a",
  goldDark: "#c9a020",
  accent: "#7c3aed",
  accentLight: "#a855f7",
  red: "#ef4444",
  green: "#22c55e",
  blue: "#3b82f6",
  text: "#f0f0f8",
  textMuted: "#8888aa",
  border: "#2a2a40",
  borderGold: "#f5c84255",
};

const style = {
  app: {
    minHeight: "100vh",
    background: COLORS.bg,
    fontFamily: "'Georgia', 'Times New Roman', serif",
    color: COLORS.text,
    padding: "0",
    margin: "0",
  },
  header: {
    background: `linear-gradient(135deg, #0d0d18 0%, #1a0a2e 50%, #0d0d18 100%)`,
    borderBottom: `2px solid ${COLORS.goldDark}`,
    padding: "32px 24px 24px",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
  },
  headerGlow: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "600px",
    height: "200px",
    background:
      "radial-gradient(ellipse, rgba(245,200,66,0.08) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  title: {
    fontSize: "clamp(28px, 5vw, 48px)",
    fontWeight: "bold",
    color: COLORS.gold,
    letterSpacing: "4px",
    textTransform: "uppercase",
    margin: "0 0 8px",
    textShadow: "0 0 30px rgba(245,200,66,0.4)",
  },
  subtitle: {
    fontSize: "13px",
    color: COLORS.textMuted,
    letterSpacing: "6px",
    textTransform: "uppercase",
  },
  artemisIcon: {
    fontSize: "40px",
    marginBottom: "12px",
    display: "block",
    filter: "drop-shadow(0 0 12px rgba(245,200,66,0.5))",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "32px 16px",
  },
  card: {
    background: COLORS.bgCard,
    border: `1px solid ${COLORS.border}`,
    borderRadius: "12px",
    padding: "24px",
    marginBottom: "24px",
  },
  cardTitle: {
    fontSize: "16px",
    fontWeight: "bold",
    color: COLORS.gold,
    textTransform: "uppercase",
    letterSpacing: "3px",
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  stepBadge: {
    background: COLORS.gold,
    color: "#000",
    borderRadius: "50%",
    width: "26px",
    height: "26px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    fontWeight: "bold",
    flexShrink: 0,
  },
  input: {
    background: "#0f0f1a",
    border: `1px solid ${COLORS.border}`,
    borderRadius: "8px",
    color: COLORS.text,
    padding: "12px 16px",
    fontSize: "15px",
    width: "100%",
    boxSizing: "border-box",
    outline: "none",
    fontFamily: "'Georgia', serif",
    transition: "border-color 0.2s",
  },
  btn: (variant = "gold", size = "md") => ({
    background:
      variant === "gold"
        ? `linear-gradient(135deg, ${COLORS.goldDark}, ${COLORS.gold})`
        : variant === "accent"
          ? `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentLight})`
          : variant === "danger"
            ? `linear-gradient(135deg, #991b1b, ${COLORS.red})`
            : variant === "ghost"
              ? "transparent"
              : "#1e1e30",
    border: variant === "ghost" ? `1px solid ${COLORS.border}` : "none",
    borderRadius: "8px",
    color: variant === "gold" ? "#000" : COLORS.text,
    padding: size === "sm" ? "8px 14px" : "12px 24px",
    fontSize: size === "sm" ? "12px" : "14px",
    fontWeight: "bold",
    cursor: "pointer",
    letterSpacing: "1px",
    textTransform: "uppercase",
    transition: "all 0.2s",
    fontFamily: "'Georgia', serif",
  }),
  playerTag: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    background: "#1a1a2e",
    border: `1px solid ${COLORS.border}`,
    borderRadius: "6px",
    padding: "6px 12px",
    margin: "4px",
    fontSize: "13px",
    color: COLORS.text,
  },
  removeBtn: {
    background: "transparent",
    border: "none",
    color: COLORS.red,
    cursor: "pointer",
    fontSize: "14px",
    padding: "0",
    lineHeight: "1",
  },
  groupCard: {
    background: "#0f0f1a",
    border: `1px solid ${COLORS.border}`,
    borderRadius: "10px",
    padding: "16px",
    marginBottom: "16px",
  },
  groupTitle: {
    fontSize: "13px",
    fontWeight: "bold",
    color: COLORS.gold,
    letterSpacing: "3px",
    textTransform: "uppercase",
    marginBottom: "12px",
    paddingBottom: "8px",
    borderBottom: `1px solid ${COLORS.border}`,
  },
  matchRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "8px 10px",
    borderRadius: "6px",
    background: "#12121e",
    marginBottom: "6px",
    fontSize: "13px",
  },
  vsLabel: {
    color: COLORS.gold,
    fontWeight: "bold",
    fontSize: "11px",
    letterSpacing: "2px",
    padding: "0 12px",
  },
  tab: (active) => ({
    padding: "10px 20px",
    background: active
      ? `linear-gradient(135deg, ${COLORS.goldDark}, ${COLORS.gold})`
      : "#1a1a2e",
    border: `1px solid ${active ? COLORS.gold : COLORS.border}`,
    borderRadius: "8px 8px 0 0",
    color: active ? "#000" : COLORS.textMuted,
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "bold",
    letterSpacing: "2px",
    textTransform: "uppercase",
    transition: "all 0.2s",
    fontFamily: "'Georgia', serif",
  }),
  bracketMatch: {
    background: "#0f0f1a",
    border: `1px solid ${COLORS.border}`,
    borderRadius: "8px",
    padding: "10px 14px",
    minWidth: "180px",
    marginBottom: "8px",
  },
  bracketPlayer: {
    padding: "5px 0",
    fontSize: "13px",
    borderBottom: `1px solid ${COLORS.border}`,
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: COLORS.text,
  },
  infoBox: (color = COLORS.accent) => ({
    background: `${color}18`,
    border: `1px solid ${color}44`,
    borderRadius: "8px",
    padding: "12px 16px",
    marginBottom: "16px",
    fontSize: "13px",
    color: COLORS.text,
    lineHeight: "1.6",
  }),
  grid2: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "16px",
  },
  finalBanner: {
    background: `linear-gradient(135deg, #1a100a, #2a1800, #1a100a)`,
    border: `2px solid ${COLORS.gold}`,
    borderRadius: "12px",
    padding: "24px",
    textAlign: "center",
    marginBottom: "24px",
  },
};

// --- LOGIC HELPERS ---

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function computeGroups(players) {
  const n = players.length;
  let groupSize, numGroups;
  if (n <= 8) {
    groupSize = 2;
    numGroups = Math.ceil(n / 2);
  } else if (n <= 16) {
    groupSize = 4;
    numGroups = Math.ceil(n / 4);
  } else if (n <= 32) {
    groupSize = 4;
    numGroups = Math.ceil(n / 4);
  } else {
    groupSize = 5;
    numGroups = Math.ceil(n / 5);
  }

  const shuffled = shuffle(players);
  const groups = [];
  for (let i = 0; i < numGroups; i++) {
    groups.push({
      name: `Groupe ${String.fromCharCode(65 + i)}`,
      players: shuffled.slice(i * groupSize, (i + 1) * groupSize),
    });
  }
  return groups;
}

function groupMatches(group) {
  const matches = [];
  const p = group.players;
  for (let i = 0; i < p.length; i++) {
    for (let j = i + 1; j < p.length; j++) {
      matches.push({ home: p[i], away: p[j], leg: 1 });
      matches.push({ home: p[j], away: p[i], leg: 2 });
    }
  }
  return matches;
}

function computeKnockout(players, round) {
  const shuffled = shuffle(players);
  const matches = [];
  for (let i = 0; i < shuffled.length; i += 2) {
    if (i + 1 < shuffled.length) {
      matches.push({ home: shuffled[i], away: shuffled[i + 1], round });
    }
  }
  return matches;
}

function getRoundName(n) {
  if (n === 2) return "Finale";
  if (n === 4) return "Demi-finales";
  if (n === 8) return "Quarts de finale";
  if (n === 16) return "Huitièmes de finale";
  if (n === 32) return "32èmes de finale";
  return `Tour de ${n}`;
}

function getQualifiersCount(numGroups) {
  // From groups, qualify top 2 per group (or 1 if 2-player groups)
  return numGroups * 2;
}

function nextPowerOf2(n) {
  let p = 1;
  while (p < n) p *= 2;
  return p;
}

// ---- MAIN APP ----
export default function App() {
  const [phase, setPhase] = useState("setup"); // setup | groups | knockout | final
  const [playerInput, setPlayerInput] = useState("");
  const [players, setPlayers] = useState([]);
  const [groups, setGroups] = useState([]);
  const [knockoutRounds, setKnockoutRounds] = useState([]);
  const [tab, setTab] = useState("groups");
  const [showFinalTable, setShowFinalTable] = useState(false);

  const addPlayer = useCallback(() => {
    const name = playerInput.trim();
    if (!name || players.includes(name)) return;
    setPlayers((p) => [...p, name]);
    setPlayerInput("");
  }, [playerInput, players]);

  const removePlayer = useCallback((name) => {
    setPlayers((p) => p.filter((x) => x !== name));
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addPlayer();
  };

  const startTournament = () => {
    if (players.length < 4) return;
    const g = computeGroups(players);
    setGroups(g);

    // Compute knockout from qualifiers
    const qualCount = getQualifiersCount(g.length);
    const bracketSize = nextPowerOf2(qualCount);
    const placeholders = Array.from(
      { length: bracketSize },
      (_, i) => `Qualifié #${i + 1}`,
    );

    const rounds = [];
    let cur = placeholders;
    while (cur.length >= 2) {
      const roundName = getRoundName(cur.length);
      const matches = computeKnockout(cur, roundName);
      rounds.push({ name: roundName, matches, isFinal: cur.length === 2 });
      cur = matches.map((_, i) => `Vainqueur M${i + 1}`);
    }
    setKnockoutRounds(rounds);
    setPhase("groups");
    setTab("groups");
  };

  const reset = () => {
    setPhase("setup");
    setPlayers([]);
    setGroups([]);
    setKnockoutRounds([]);
    setShowFinalTable(false);
    setPlayerInput("");
  };

  return (
    <div style={style.app}>
      {/* HEADER */}
      <div style={style.header}>
        <div style={style.headerGlow} />
        <span style={style.artemisIcon}>🏆</span>
        <h1 style={style.title}>ArtémisGaming</h1>
        <p style={style.subtitle}>Simulateur de Tournoi eFootball</p>
        {phase !== "setup" && (
          <button
            style={{
              ...style.btn("ghost", "sm"),
              position: "absolute",
              top: "20px",
              right: "20px",
            }}
            onClick={reset}
          >
            ↩ Réinitialiser
          </button>
        )}
      </div>

      <div style={style.container}>
        {/* ---- PHASE SETUP ---- */}
        {phase === "setup" && (
          <>
            {/* Info */}
            <div style={style.infoBox(COLORS.gold)}>
              <strong style={{ color: COLORS.gold }}>
                📋 Comment ça marche :
              </strong>
              <ul style={{ margin: "8px 0 0", paddingLeft: "20px" }}>
                <li>Ajoutez les participants un par un</li>
                <li>
                  Le simulateur crée automatiquement les groupes et les matchs
                  aller-retour
                </li>
                <li>
                  Le tableau à élimination directe est généré (huitièmes →
                  finale)
                </li>
                <li>La finale est en match unique</li>
              </ul>
            </div>

            {/* PLAYER INPUT */}
            <div style={style.card}>
              <div style={style.cardTitle}>
                <div style={style.stepBadge}>1</div>
                Ajouter les participants
              </div>
              <div
                style={{ display: "flex", gap: "10px", marginBottom: "16px" }}
              >
                <input
                  style={style.input}
                  placeholder="Nom du joueur..."
                  value={playerInput}
                  onChange={(e) => setPlayerInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
                <button
                  style={{
                    ...style.btn("gold"),
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                  onClick={addPlayer}
                >
                  + Ajouter
                </button>
              </div>

              {/* Counter */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  marginBottom: "16px",
                }}
              >
                <span style={{ fontSize: "13px", color: COLORS.textMuted }}>
                  <span
                    style={{
                      color: COLORS.gold,
                      fontWeight: "bold",
                      fontSize: "24px",
                    }}
                  >
                    {players.length}
                  </span>{" "}
                  participant{players.length !== 1 ? "s" : ""}
                </span>
                {players.length >= 4 && (
                  <span style={{ fontSize: "12px", color: COLORS.green }}>
                    ✓{" "}
                    {Math.ceil(players.length / (players.length <= 8 ? 2 : 4))}{" "}
                    groupes seront créés
                  </span>
                )}
              </div>

              {/* Players list */}
              <div style={{ minHeight: "40px" }}>
                {players.map((p, i) => (
                  <span key={p} style={style.playerTag}>
                    <span
                      style={{
                        color: COLORS.gold,
                        fontSize: "11px",
                        fontWeight: "bold",
                      }}
                    >
                      #{i + 1}
                    </span>
                    {p}
                    <button
                      style={style.removeBtn}
                      onClick={() => removePlayer(p)}
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* LAUNCH */}
            <div style={{ textAlign: "center" }}>
              {players.length < 4 && (
                <p
                  style={{
                    color: COLORS.textMuted,
                    fontSize: "13px",
                    marginBottom: "12px",
                  }}
                >
                  ⚠️ Minimum 4 participants requis
                </p>
              )}
              <button
                style={{
                  ...style.btn("gold"),
                  padding: "16px 48px",
                  fontSize: "16px",
                  letterSpacing: "3px",
                  opacity: players.length < 4 ? 0.4 : 1,
                  cursor: players.length < 4 ? "not-allowed" : "pointer",
                }}
                onClick={startTournament}
                disabled={players.length < 4}
              >
                🎲 Lancer le Tirage au Sort
              </button>
            </div>
          </>
        )}

        {/* ---- PHASE GROUPES / KNOCKOUT ---- */}
        {phase !== "setup" && (
          <>
            {/* Summary bar */}
            <div
              style={{
                background: "#12121e",
                border: `1px solid ${COLORS.border}`,
                borderRadius: "10px",
                padding: "16px 20px",
                marginBottom: "24px",
                display: "flex",
                flexWrap: "wrap",
                gap: "24px",
              }}
            >
              <Stat label="Participants" value={players.length} icon="👥" />
              <Stat label="Groupes" value={groups.length} icon="📋" />
              <Stat
                label="Qualifiés"
                value={getQualifiersCount(groups.length)}
                icon="⚡"
              />
              <Stat
                label="Phases éliminatoires"
                value={knockoutRounds.length}
                icon="🏆"
              />
            </div>

            {/* TABS */}
            <div
              style={{
                display: "flex",
                gap: "4px",
                marginBottom: "0",
                flexWrap: "wrap",
              }}
            >
              {["groups", ...knockoutRounds.map((r) => r.name), "tableau"].map(
                (t) => (
                  <button
                    key={t}
                    style={style.tab(tab === t)}
                    onClick={() => setTab(t)}
                  >
                    {t === "groups"
                      ? "🏟 Phase de groupes"
                      : t === "tableau"
                        ? "📊 Tableau final"
                        : t === "Finale"
                          ? `⭐ ${t}`
                          : `🔥 ${t}`}
                  </button>
                ),
              )}
            </div>
            <div
              style={{
                border: `1px solid ${COLORS.border}`,
                borderRadius: "0 12px 12px 12px",
                background: COLORS.bgCard,
                padding: "24px",
              }}
            >
              {/* GROUPS TAB */}
              {tab === "groups" && (
                <>
                  <div
                    style={{
                      ...style.infoBox(COLORS.green),
                      marginBottom: "20px",
                    }}
                  >
                    <strong style={{ color: COLORS.green }}>
                      📌 Phase de groupes — Matchs aller-retour
                    </strong>
                    <br />
                    Les 2 premiers de chaque groupe se qualifient pour la phase
                    éliminatoire.
                  </div>
                  <div style={style.grid2}>
                    {groups.map((group) => (
                      <GroupCard
                        key={group.name}
                        group={group}
                        matches={groupMatches(group)}
                      />
                    ))}
                  </div>
                </>
              )}

              {/* KNOCKOUT TABS */}
              {knockoutRounds.map(
                (round) =>
                  tab === round.name && (
                    <KnockoutRound key={round.name} round={round} />
                  ),
              )}

              {/* TABLEAU FINAL */}
              {tab === "tableau" && (
                <FinalTableau
                  groups={groups}
                  knockoutRounds={knockoutRounds}
                  players={players}
                />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value, icon }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: "22px" }}>{icon}</div>
      <div style={{ fontSize: "22px", fontWeight: "bold", color: COLORS.gold }}>
        {value}
      </div>
      <div
        style={{
          fontSize: "11px",
          color: COLORS.textMuted,
          textTransform: "uppercase",
          letterSpacing: "1px",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function GroupCard({ group, matches }) {
  const legs1 = matches.filter((m) => m.leg === 1);
  const legs2 = matches.filter((m) => m.leg === 2);
  return (
    <div style={style.groupCard}>
      <div style={style.groupTitle}>🏟 {group.name}</div>
      {/* Players */}
      <div style={{ marginBottom: "12px" }}>
        {group.players.map((p, i) => (
          <div
            key={p}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "5px 8px",
              fontSize: "13px",
              borderBottom:
                i < group.players.length - 1
                  ? `1px solid ${COLORS.border}`
                  : "none",
            }}
          >
            <span
              style={{ color: COLORS.gold, fontSize: "11px", minWidth: "18px" }}
            >
              {i + 1}.
            </span>
            {p}
          </div>
        ))}
      </div>
      {/* Aller */}
      <div
        style={{
          fontSize: "11px",
          color: COLORS.textMuted,
          letterSpacing: "2px",
          marginBottom: "6px",
          textTransform: "uppercase",
        }}
      >
        ⚽ Matchs Aller
      </div>
      {legs1.map((m, i) => (
        <MatchRow key={i} home={m.home} away={m.away} />
      ))}
      {/* Retour */}
      <div
        style={{
          fontSize: "11px",
          color: COLORS.textMuted,
          letterSpacing: "2px",
          margin: "10px 0 6px",
          textTransform: "uppercase",
        }}
      >
        🔄 Matchs Retour
      </div>
      {legs2.map((m, i) => (
        <MatchRow key={i} home={m.home} away={m.away} />
      ))}
    </div>
  );
}

function MatchRow({ home, away }) {
  return (
    <div style={style.matchRow}>
      <span style={{ flex: 1, textAlign: "right", fontSize: "13px" }}>
        {home}
      </span>
      <span style={style.vsLabel}>VS</span>
      <span style={{ flex: 1, textAlign: "left", fontSize: "13px" }}>
        {away}
      </span>
    </div>
  );
}

function KnockoutRound({ round }) {
  const isFinal = round.isFinal;
  return (
    <>
      {isFinal ? (
        <div style={style.finalBanner}>
          <div style={{ fontSize: "32px", marginBottom: "8px" }}>🏆</div>
          <div
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: COLORS.gold,
              letterSpacing: "4px",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}
          >
            FINALE
          </div>
          <div
            style={{
              fontSize: "13px",
              color: COLORS.textMuted,
              marginBottom: "20px",
            }}
          >
            Match unique — Sans match retour
          </div>
          {round.matches.map((m, i) => (
            <div
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "16px",
                background: "#1a1000",
                border: `1px solid ${COLORS.gold}`,
                borderRadius: "10px",
                padding: "16px 32px",
                fontSize: "16px",
              }}
            >
              <span style={{ color: COLORS.gold, fontWeight: "bold" }}>
                {m.home}
              </span>
              <span
                style={{
                  color: COLORS.textMuted,
                  fontSize: "12px",
                  letterSpacing: "2px",
                }}
              >
                VS
              </span>
              <span style={{ color: COLORS.gold, fontWeight: "bold" }}>
                {m.away}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div
            style={{ ...style.infoBox(COLORS.accent), marginBottom: "20px" }}
          >
            <strong style={{ color: COLORS.accentLight }}>
              ⚡ {round.name} — Matchs aller-retour
            </strong>
            <br />
            Le vainqueur de chaque confrontation passe au tour suivant.
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "16px",
            }}
          >
            {round.matches.map((m, i) => (
              <KnockoutMatch key={i} match={m} num={i + 1} />
            ))}
          </div>
        </>
      )}
    </>
  );
}

function KnockoutMatch({ match, num }) {
  return (
    <div
      style={{
        background: "#0f0f1a",
        border: `1px solid ${COLORS.border}`,
        borderRadius: "10px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          background: "#1a1a2e",
          padding: "8px 12px",
          fontSize: "11px",
          color: COLORS.textMuted,
          letterSpacing: "2px",
          textTransform: "uppercase",
          borderBottom: `1px solid ${COLORS.border}`,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>Match {num}</span>
        <span style={{ color: COLORS.gold }}>Aller · Retour</span>
      </div>
      <div style={{ padding: "12px" }}>
        <div style={style.bracketPlayer}>
          <span style={{ fontSize: "16px" }}>🏠</span>
          <span>{match.home}</span>
        </div>
        <div
          style={{
            textAlign: "center",
            padding: "6px 0",
            fontSize: "11px",
            color: COLORS.gold,
            letterSpacing: "3px",
          }}
        >
          VS
        </div>
        <div style={{ ...style.bracketPlayer, borderBottom: "none" }}>
          <span style={{ fontSize: "16px" }}>✈️</span>
          <span>{match.away}</span>
        </div>
      </div>
    </div>
  );
}

function FinalTableau({ groups, knockoutRounds, players }) {
  return (
    <div>
      <div style={{ ...style.finalBanner, marginBottom: "28px" }}>
        <div style={{ fontSize: "28px", marginBottom: "8px" }}>📊</div>
        <div
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            color: COLORS.gold,
            letterSpacing: "4px",
            textTransform: "uppercase",
          }}
        >
          Tableau Complet du Tournoi
        </div>
        <div
          style={{
            fontSize: "13px",
            color: COLORS.textMuted,
            marginTop: "6px",
          }}
        >
          ArtémisGaming · eFootball · {players.length} participants
        </div>
      </div>

      {/* Phase de groupes summary */}
      <Section title="Phase de Groupes" icon="🏟" color={COLORS.green}>
        <div style={style.grid2}>
          {groups.map((g) => (
            <div key={g.name} style={{ ...style.groupCard, marginBottom: 0 }}>
              <div style={style.groupTitle}>{g.name}</div>
              {g.players.map((p, i) => (
                <div
                  key={p}
                  style={{
                    padding: "5px 0",
                    fontSize: "13px",
                    display: "flex",
                    gap: "8px",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      color: COLORS.gold,
                      fontSize: "11px",
                      minWidth: "18px",
                    }}
                  >
                    {i + 1}.
                  </span>{" "}
                  {p}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: "12px",
            fontSize: "12px",
            color: COLORS.textMuted,
          }}
        >
          ↑ Les 2 premiers de chaque groupe se qualifient (
          {getQualifiersCount(groups.length)} qualifiés au total)
        </div>
      </Section>

      {/* Knockout phases */}
      {knockoutRounds.map((round) => (
        <Section
          key={round.name}
          title={round.name}
          icon={round.isFinal ? "⭐" : "🔥"}
          color={round.isFinal ? COLORS.gold : COLORS.accent}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "12px",
            }}
          >
            {round.matches.map((m, i) => (
              <div
                key={i}
                style={{
                  background: "#0f0f1a",
                  border: `1px solid ${round.isFinal ? COLORS.gold : COLORS.border}`,
                  borderRadius: "8px",
                  padding: "12px 14px",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    color: COLORS.textMuted,
                    marginBottom: "8px",
                    letterSpacing: "1px",
                  }}
                >
                  Match {i + 1} {round.isFinal ? "" : "· Aller-Retour"}
                </div>
                <div style={{ fontSize: "13px", marginBottom: "4px" }}>
                  🏠 {m.home}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: COLORS.gold,
                    textAlign: "center",
                    padding: "2px 0",
                  }}
                >
                  VS
                </div>
                <div style={{ fontSize: "13px" }}>✈️ {m.away}</div>
              </div>
            ))}
          </div>
          {round.isFinal && (
            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <div style={{ fontSize: "28px", marginBottom: "4px" }}>🥇</div>
              <div
                style={{
                  color: COLORS.gold,
                  letterSpacing: "3px",
                  fontWeight: "bold",
                  textTransform: "uppercase",
                }}
              >
                Le champion sera couronné
              </div>
            </div>
          )}
        </Section>
      ))}
    </div>
  );
}

function Section({ title, icon, color, children }) {
  return (
    <div style={{ marginBottom: "28px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "14px",
          paddingBottom: "10px",
          borderBottom: `2px solid ${color}44`,
        }}
      >
        <span style={{ fontSize: "20px" }}>{icon}</span>
        <span
          style={{
            fontSize: "14px",
            fontWeight: "bold",
            color,
            textTransform: "uppercase",
            letterSpacing: "3px",
          }}
        >
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}
