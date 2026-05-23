import { useState, useEffect, useRef, useCallback } from "react";

const COLORS = {
  bg: "#0a0a0f",
  bgCard: "#12121a",
  bgCard2: "#1a1a26",
  border: "#2a2a3a",
  accent: "#7c6ef7",
  accentGlow: "#9d92ff",
  accentDim: "#3d3680",
  teal: "#2dd4bf",
  tealDim: "#134e48",
  amber: "#f59e0b",
  amberDim: "#451a03",
  coral: "#f87171",
  coralDim: "#450a0a",
  green: "#4ade80",
  greenDim: "#052e16",
  pink: "#f472b6",
  pinkDim: "#500724",
  textPrimary: "#f0eeff",
  textSecondary: "#9090b0",
  textDim: "#50506a",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&family=Clash+Display:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${COLORS.bg}; color: ${COLORS.textPrimary}; font-family: 'Space Grotesk', sans-serif; }
  ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 2px; }
  .nav-item { cursor: pointer; padding: 10px 14px; border-radius: 10px; display: flex; align-items: center; gap: 10px; font-size: 13px; font-weight: 500; color: ${COLORS.textSecondary}; transition: all 0.2s; white-space: nowrap; }
  .nav-item:hover { background: ${COLORS.bgCard2}; color: ${COLORS.textPrimary}; }
  .nav-item.active { background: ${COLORS.accentDim}; color: ${COLORS.accentGlow}; }
  .btn-primary { background: ${COLORS.accent}; color: white; border: none; border-radius: 10px; padding: 10px 20px; font-family: 'Space Grotesk', sans-serif; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
  .btn-primary:hover { background: ${COLORS.accentGlow}; transform: translateY(-1px); }
  .btn-ghost { background: transparent; color: ${COLORS.textSecondary}; border: 1px solid ${COLORS.border}; border-radius: 10px; padding: 9px 18px; font-family: 'Space Grotesk', sans-serif; font-size: 13px; font-weight: 500; cursor: pointer; transition: all 0.2s; }
  .btn-ghost:hover { border-color: ${COLORS.accent}; color: ${COLORS.textPrimary}; }
  .card { background: ${COLORS.bgCard}; border: 1px solid ${COLORS.border}; border-radius: 16px; padding: 20px; }
  .card2 { background: ${COLORS.bgCard2}; border: 1px solid ${COLORS.border}; border-radius: 12px; padding: 16px; }
  .tag { display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; letter-spacing: 0.03em; }
  .progress-bar { height: 6px; background: ${COLORS.bgCard2}; border-radius: 3px; overflow: hidden; }
  .progress-fill { height: 100%; border-radius: 3px; transition: width 0.5s ease; }
  .avatar { width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; flex-shrink: 0; }
  .input { background: ${COLORS.bgCard2}; border: 1px solid ${COLORS.border}; border-radius: 10px; padding: 10px 14px; color: ${COLORS.textPrimary}; font-family: 'Space Grotesk', sans-serif; font-size: 13px; width: 100%; outline: none; transition: border-color 0.2s; }
  .input:focus { border-color: ${COLORS.accent}; }
  .input::placeholder { color: ${COLORS.textDim}; }
  .pulse { animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
  .spin { animation: spin 1s linear infinite; }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  .float { animation: float 3s ease-in-out infinite; }
  @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
  .glow-accent { box-shadow: 0 0 20px ${COLORS.accentDim}; }
  .fadeIn { animation: fadeIn 0.3s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  .chat-input { background: ${COLORS.bgCard2}; border: 1px solid ${COLORS.border}; border-radius: 12px; padding: 12px 16px; color: ${COLORS.textPrimary}; font-family: 'Space Grotesk', sans-serif; font-size: 13px; width: 100%; outline: none; resize: none; transition: border-color 0.2s; min-height: 44px; }
  .chat-input:focus { border-color: ${COLORS.accent}; }
  .room-card { background: ${COLORS.bgCard}; border: 1px solid ${COLORS.border}; border-radius: 16px; padding: 20px; cursor: pointer; transition: all 0.25s; }
  .room-card:hover { border-color: ${COLORS.accent}; transform: translateY(-2px); box-shadow: 0 8px 30px rgba(124,110,247,0.15); }
  .stat-badge { display: flex; flex-direction: column; align-items: center; padding: 14px; background: ${COLORS.bgCard2}; border-radius: 12px; gap: 4px; }
  .xp-bar { height: 3px; background: ${COLORS.border}; border-radius: 2px; overflow: hidden; margin-top: 2px; }
  .xp-fill { height: 100%; background: linear-gradient(90deg, ${COLORS.accent}, ${COLORS.teal}); border-radius: 2px; }
  select { background: ${COLORS.bgCard2}; border: 1px solid ${COLORS.border}; border-radius: 10px; padding: 10px 14px; color: ${COLORS.textPrimary}; font-family: 'Space Grotesk', sans-serif; font-size: 13px; outline: none; cursor: pointer; }
  .notif { position: fixed; top: 20px; right: 20px; background: ${COLORS.bgCard}; border: 1px solid ${COLORS.accent}; border-radius: 12px; padding: 14px 18px; font-size: 13px; color: ${COLORS.textPrimary}; z-index: 1000; animation: slideIn 0.3s ease; max-width: 300px; box-shadow: 0 8px 30px rgba(0,0,0,0.4); }
  @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
`;

const SUBJECTS = [
  { id: "math", name: "Mathematics", icon: "🧮", color: COLORS.accent, world: "Cyber Logic Lab" },
  { id: "physics", name: "Physics", icon: "⚛️", color: COLORS.teal, world: "Space Station" },
  { id: "biology", name: "Biology", icon: "🧬", color: COLORS.green, world: "Nature Research Lab" },
  { id: "chemistry", name: "Chemistry", icon: "⚗️", color: COLORS.coral, world: "Neon Laboratory" },
  { id: "literature", name: "Literature", icon: "📚", color: COLORS.amber, world: "Ancient Library" },
  { id: "cs", name: "Computer Science", icon: "💻", color: COLORS.pink, world: "Digital Nexus" },
];

const ROOMS = [
  { id: 1, name: "Midnight Math Club", subject: "math", members: 12, max: 20, theme: "Cyber Lab", status: "🔥 Active", isPublic: true },
  { id: 2, name: "Bio Scholars", subject: "biology", members: 5, max: 10, theme: "Nature Lab", status: "🌱 Calm", isPublic: true },
  { id: 3, name: "Physics Grind", subject: "physics", members: 8, max: 15, theme: "Space Station", status: "⚡ Intense", isPublic: true },
  { id: 4, name: "CS Bootcamp", subject: "cs", members: 19, max: 20, theme: "Digital Nexus", status: "🔥 Active", isPublic: false },
];

const LEADERBOARD = [
  { rank: 1, name: "StarBlazer", xp: 28400, streak: 47, hours: 284, avatar: "SB", color: "#f59e0b" },
  { rank: 2, name: "QuantumMind", xp: 24100, streak: 31, hours: 241, avatar: "QM", color: "#7c6ef7" },
  { rank: 3, name: "NightOwl", xp: 21800, streak: 28, hours: 218, avatar: "NO", color: "#2dd4bf" },
  { rank: 4, name: "CodeWitch", xp: 19200, streak: 22, hours: 192, avatar: "CW", color: "#f472b6" },
  { rank: 5, name: "You", xp: 15400, streak: 14, hours: 154, avatar: "YO", color: "#4ade80", isUser: true },
  { rank: 6, name: "AlphaGrind", xp: 13900, streak: 9, hours: 139, avatar: "AG", color: "#f87171" },
];

const CHALLENGES = [
  { id: 1, title: "No Phone 45 min", icon: "📵", xp: 150, type: "Solo", expires: "3h", done: false },
  { id: 2, title: "Solve 20 Math Problems", icon: "🧮", xp: 200, type: "Solo", expires: "12h", done: true },
  { id: 3, title: "3 Pomodoros Today", icon: "🍅", xp: 120, type: "Solo", expires: "8h", done: false },
  { id: 4, title: "Study 2hrs with a Friend", icon: "👥", xp: 300, type: "Friends", expires: "24h", done: false },
  { id: 5, title: "Review Yesterday's Notes", icon: "📝", xp: 100, type: "Solo", expires: "6h", done: false },
];

const PETS = [
  { name: "Lumie", stage: "Baby", emoji: "🐣", mood: "happy", xp: 40, maxXp: 100, color: COLORS.amber },
  { name: "Crysta", stage: "Teen", emoji: "🦋", mood: "happy", xp: 75, maxXp: 100, color: COLORS.pink },
  { name: "Nexus", stage: "Evolved", emoji: "🐉", mood: "happy", xp: 90, maxXp: 100, color: COLORS.teal },
];

const ACHIEVEMENTS = [
  { id: "early", name: "3AM Scholar", icon: "🌙", desc: "Study after midnight", secret: false, earned: true },
  { id: "streak7", name: "7 Day Streak", icon: "🔥", desc: "Study 7 days in a row", secret: false, earned: true },
  { id: "100h", name: "100 Hour Club", icon: "💯", desc: "Study 100 hours total", secret: false, earned: false },
  { id: "noquit", name: "No Quit Challenge", icon: "🛡️", desc: "Never exit focus early", secret: true, earned: false },
  { id: "midnight", name: "Midnight Scholar", icon: "🦉", desc: "???", secret: true, earned: false },
];

const SOUNDS = [
  { id: "rain", name: "Rain room", icon: "🌧️", active: false },
  { id: "library", name: "Library", icon: "📚", active: true },
  { id: "cafe", name: "Cafe", icon: "☕", active: false },
  { id: "lofi", name: "Lo-fi Music", icon: "🎵", active: false },
  { id: "fire", name: "Fireplace", icon: "🔥", active: false },
  { id: "nature", name: "Nature", icon: "🌿", active: false },
];

function Notification({ msg, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3500); return () => clearTimeout(t); }, []);
  return <div className="notif">✨ {msg}</div>;
}

function StudyRoom3D({ focusMode, setFocusMode, lockerOpen, setLockerOpen }) {
  const [timeOfDay, setTimeOfDay] = useState("night");
  const [weather, setWeather] = useState("clear");
  const [camAngle, setCamAngle] = useState(0);
  const [timer, setTimer] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (focusMode && timerRunning) {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [focusMode, timerRunning]);

  const fmtTime = (s) => `${String(Math.floor(s / 3600)).padStart(2, "0")}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const skyColors = { night: ["#0a0015", "#1a0a40"], dawn: ["#1a0a20", "#6b21a8"], day: ["#0c4a6e", "#38bdf8"], dusk: ["#1c0533", "#9333ea"] };
  const sky = skyColors[timeOfDay];
  const weatherIcons = { clear: "✨", rain: "🌧️", snow: "❄️", storm: "⛈️" };

  const startFocus = () => { setLockerOpen(false); setFocusMode(true); setTimerRunning(true); };
  const exitFocus = () => { setFocusMode(false); setTimerRunning(false); setLockerOpen(true); setTimer(0); };

  return (
    <div className="fadeIn" style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>Study Room</div>
          <div style={{ color: COLORS.textSecondary, fontSize: 13 }}>Your personal 3D study space</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["🌙 Night", "🌅 Dawn", "☀️ Day", "🌆 Dusk"].map((l, i) => {
            const k = ["night", "dawn", "day", "dusk"][i];
            return <button key={k} onClick={() => setTimeOfDay(k)} style={{ background: timeOfDay === k ? COLORS.accentDim : COLORS.bgCard2, border: `1px solid ${timeOfDay === k ? COLORS.accent : COLORS.border}`, borderRadius: 8, padding: "6px 12px", color: timeOfDay === k ? COLORS.accentGlow : COLORS.textSecondary, fontSize: 12, cursor: "pointer" }}>{l}</button>;
          })}
        </div>
      </div>

      <div style={{ position: "relative", borderRadius: 20, overflow: "hidden", border: `1px solid ${COLORS.border}`, height: 380, flexShrink: 0 }}>
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${sky[0]} 0%, ${sky[1]} 60%, #12121a 100%)`, transition: "background 1s" }} />
        {timeOfDay === "night" && <div style={{ position: "absolute", top: 20, right: 30, fontSize: 28 }}>🌙</div>}
        {timeOfDay === "night" && Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="pulse" style={{ position: "absolute", width: 2, height: 2, background: "white", borderRadius: "50%", top: `${Math.random() * 40}%`, left: `${Math.random() * 100}%`, opacity: 0.6 + Math.random() * 0.4, animationDelay: `${Math.random() * 2}s` }} />
        ))}
        {timeOfDay === "day" && <div style={{ position: "absolute", top: 15, right: 40, fontSize: 32 }}>☀️</div>}

        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "65%", background: "#1a1420", borderTopLeftRadius: 30, borderTopRightRadius: 30 }}>
          <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", bottom: 20, width: "80%", height: "85%", background: "#0e0e1a", borderRadius: 16, border: `1px solid #2a2a3a`, padding: 20, display: "flex", alignItems: "flex-end", gap: 20 }}>
            <div style={{ flex: 1, height: "100%", background: "#16162a", borderRadius: 12, border: `1px solid #3a3a4a`, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 12 }}>
              <div style={{ display: "flex", gap: 6 }}>
                <div style={{ width: 10, height: 10, background: COLORS.coral, borderRadius: "50%", opacity: 0.8 }} />
                <div style={{ width: 10, height: 10, background: COLORS.amber, borderRadius: "50%", opacity: 0.8 }} />
                <div style={{ width: 10, height: 10, background: COLORS.green, borderRadius: "50%", opacity: 0.8 }} />
              </div>
              <div style={{ background: "#0a0a18", borderRadius: 8, padding: 10, fontSize: 11, fontFamily: "DM Mono, monospace", color: COLORS.teal, lineHeight: 1.6 }}>
                <div style={{ color: COLORS.accent }}>{">"} StudyVault</div>
                <div style={{ color: COLORS.textSecondary }}>Session active</div>
                <div style={{ color: COLORS.green }}>XP: +240</div>
              </div>
            </div>

            <div style={{ width: 100, display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ background: "#2a1a40", borderRadius: 10, padding: 8, textAlign: "center", border: `1px solid ${COLORS.accentDim}` }}>
                <div style={{ fontSize: 10, color: COLORS.textSecondary }}>DESK LAMP</div>
                <div style={{ fontSize: 18 }}>💡</div>
                <div style={{ width: "100%", height: 3, background: COLORS.accent, borderRadius: 2, marginTop: 4, boxShadow: `0 0 8px ${COLORS.accent}` }} />
              </div>
              <div onClick={() => { if (!focusMode) { setLockerOpen(!lockerOpen); } }} style={{ background: lockerOpen ? "#1a2a1a" : "#2a1a1a", borderRadius: 10, padding: 8, textAlign: "center", border: `1px solid ${lockerOpen ? COLORS.tealDim : COLORS.coralDim}`, cursor: "pointer", transition: "all 0.3s" }}>
                <div style={{ fontSize: 10, color: COLORS.textSecondary }}>LOCKER</div>
                <div style={{ fontSize: 18 }}>{lockerOpen ? "🔓" : "🔒"}</div>
                <div style={{ fontSize: 9, color: lockerOpen ? COLORS.green : COLORS.coral }}>
                  {focusMode ? "LOCKED" : lockerOpen ? "OPEN" : "CLOSED"}
                </div>
              </div>
            </div>

            <div style={{ width: 70 }}>
              <div style={{ background: "#16182a", borderRadius: 8, height: 80, border: `1px solid #3a3a4a`, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 6 }}>
                {["📕", "📗", "📘", "📙"].map((b, i) => <div key={i} style={{ fontSize: 14 }}>{b}</div>)}
              </div>
            </div>
          </div>
        </div>

        <div style={{ position: "absolute", bottom: 20, right: 20, display: "flex", gap: 6 }}>
          {["🌧️", "❄️", "⛈️", "✨"].map((w, i) => {
            const wk = ["rain", "snow", "storm", "clear"][i];
            return <button key={wk} onClick={() => setWeather(wk)} style={{ background: weather === wk ? "rgba(124,110,247,0.3)" : "rgba(0,0,0,0.4)", border: `1px solid ${weather === wk ? COLORS.accent : "transparent"}`, borderRadius: 8, padding: 6, fontSize: 16, cursor: "pointer" }}>{w}</button>;
          })}
        </div>

        <div style={{ position: "absolute", top: 16, left: 16, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)", borderRadius: 10, padding: "8px 14px", fontSize: 11, color: COLORS.textSecondary }}>
          {weatherIcons[weather]} {weather.charAt(0).toUpperCase() + weather.slice(1)} · {timeOfDay.charAt(0).toUpperCase() + timeOfDay.slice(1)}
        </div>

        {focusMode && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
            <div className="pulse" style={{ width: 12, height: 12, background: COLORS.green, borderRadius: "50%", boxShadow: `0 0 12px ${COLORS.green}` }} />
            <div style={{ fontSize: 13, color: COLORS.green, fontWeight: 600, letterSpacing: 2 }}>FOCUS MODE ACTIVE</div>
            <div style={{ fontSize: 48, fontFamily: "DM Mono, monospace", fontWeight: 500, color: COLORS.textPrimary, letterSpacing: 2 }}>{fmtTime(timer)}</div>
            <div style={{ fontSize: 13, color: COLORS.textSecondary }}>Phone secured in locker 🔒</div>
            <button onClick={exitFocus} style={{ background: "rgba(248,113,113,0.15)", border: `1px solid ${COLORS.coral}`, borderRadius: 10, padding: "8px 20px", color: COLORS.coral, fontSize: 13, cursor: "pointer", marginTop: 8 }}>
              Emergency Exit (−50 XP)
            </button>
          </div>
        )}
      </div>

      {!focusMode && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div className="card2" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textSecondary }}>DROP PHONE TO LOCKER</div>
            <div style={{ fontSize: 12, color: COLORS.textDim, lineHeight: 1.6 }}>Lock your phone to activate focus mode. XP penalty if you exit early.</div>
            <button className="btn-primary" onClick={startFocus} style={{ marginTop: 4 }}>🔒 Start Focus Session</button>
          </div>
          <div className="card2" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textSecondary }}>ROOM THEMES</div>
            {["Cozy Library", "Cyber Lab", "Fantasy Study"].map(t => (
              <div key={t} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                <span style={{ fontSize: 12, color: COLORS.textSecondary }}>{t}</span>
                <span className="tag" style={{ background: COLORS.accentDim, color: COLORS.accentGlow }}>Unlock</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function FocusEngine({ onNotify }) {
  const [mode, setMode] = useState("pomodoro");
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(25 * 60);
  const [session, setSession] = useState(1);
  const [totalToday, setTotalToday] = useState(147);
  const [goal, setGoal] = useState(180);
  const [inactiveWarn, setInactiveWarn] = useState(false);
  const timerRef = useRef(null);
  const inactivityRef = useRef(null);

  const configs = { pomodoro: { work: 25, break: 5 }, deep: { work: 90, break: 15 }, sprint: { work: 15, break: 3 } };

  const resetActivity = useCallback(() => {
    clearTimeout(inactivityRef.current);
    setInactiveWarn(false);
    if (isRunning) {
      inactivityRef.current = setTimeout(() => setInactiveWarn(true), 30000);
    }
  }, [isRunning]);

  useEffect(() => {
    window.addEventListener("mousemove", resetActivity);
    window.addEventListener("keydown", resetActivity);
    return () => { window.removeEventListener("mousemove", resetActivity); window.removeEventListener("keydown", resetActivity); };
  }, [resetActivity]);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTime(t => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            setSession(s => s + 1);
            setTotalToday(td => td + configs[mode].work);
            onNotify("Pomodoro complete! +120 XP earned 🎉");
            return configs[mode].work * 60;
          }
          return t - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning, mode]);

  const fmtTime = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const totalSecs = configs[mode].work * 60;
  const progress = ((totalSecs - time) / totalSecs) * 100;
  const r = 80;
  const circ = 2 * Math.PI * r;

  return (
    <div className="fadeIn" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>Focus Engine</div>

      {inactiveWarn && (
        <div style={{ background: "rgba(245,158,11,0.1)", border: `1px solid ${COLORS.amber}`, borderRadius: 12, padding: "12px 16px", fontSize: 13, color: COLORS.amber }}>
          ⚠️ Inactivity detected! Stay focused or session XP may be reduced.
        </div>
      )}

      <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        <div style={{ display: "flex", gap: 8 }}>
          {Object.keys(configs).map(m => (
            <button key={m} onClick={() => { setMode(m); setTime(configs[m].work * 60); setIsRunning(false); }} style={{ background: mode === m ? COLORS.accentDim : COLORS.bgCard2, border: `1px solid ${mode === m ? COLORS.accent : COLORS.border}`, borderRadius: 8, padding: "8px 16px", color: mode === m ? COLORS.accentGlow : COLORS.textSecondary, fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize" }}>
              {m === "pomodoro" ? "🍅 Pomodoro" : m === "deep" ? "🌊 Deep Work" : "⚡ Sprint"}
            </button>
          ))}
        </div>

        <svg width={200} height={200} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={100} cy={100} r={r} fill="none" stroke={COLORS.bgCard2} strokeWidth={8} />
          <circle cx={100} cy={100} r={r} fill="none" stroke={COLORS.accent} strokeWidth={8} strokeDasharray={circ} strokeDashoffset={circ - (circ * progress / 100)} strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s linear", filter: `drop-shadow(0 0 6px ${COLORS.accent})` }} />
        </svg>
        <div style={{ position: "absolute", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ fontSize: 42, fontFamily: "DM Mono, monospace", fontWeight: 500, letterSpacing: 2, marginTop: 8 }}>{fmtTime(time)}</div>
          <div style={{ fontSize: 12, color: COLORS.textSecondary }}>Session {session} · {configs[mode].work}min</div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={() => setIsRunning(!isRunning)} className="btn-primary" style={{ width: 120 }}>
            {isRunning ? "⏸ Pause" : "▶ Start"}
          </button>
          <button onClick={() => { setIsRunning(false); setTime(configs[mode].work * 60); }} className="btn-ghost">↺ Reset</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
        {[
          { label: "Today", value: `${totalToday}m`, sub: `Goal: ${goal}m`, color: COLORS.teal },
          { label: "Sessions", value: session - 1, sub: "completed", color: COLORS.accent },
          { label: "Streak", value: "14d", sub: "🔥 on fire", color: COLORS.amber },
        ].map(s => (
          <div key={s.label} className="stat-badge">
            <div style={{ fontSize: 22, fontWeight: 700, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 11, color: COLORS.textSecondary }}>{s.label}</div>
            <div style={{ fontSize: 10, color: COLORS.textDim }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Daily Goal Progress</div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontSize: 12, color: COLORS.textSecondary }}>{totalToday} / {goal} minutes</span>
          <span style={{ fontSize: 12, color: COLORS.teal }}>{Math.round(totalToday / goal * 100)}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${Math.min(100, totalToday / goal * 100)}%`, background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.teal})` }} />
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <span style={{ fontSize: 11, color: COLORS.textDim }}>Anti-cheat: Tab detection active</span>
          <span className="tag" style={{ background: COLORS.greenDim, color: COLORS.green, fontSize: 10 }}>● PROTECTED</span>
        </div>
      </div>
    </div>
  );
}

function AICoach({ onNotify }) {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hey! I'm your AI Study Coach 🎓 I can answer questions, create quizzes, build flashcards, summarize notes, and coach your productivity. What do you need?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("chat");
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  const quickPrompts = [
    "Give me a quiz on calculus derivatives",
    "Explain photosynthesis simply",
    "Build me a study plan for SAT in 3 weeks",
    "I feel burnt out, help me",
    "Create 5 flashcards on Newton's laws",
  ];

  const send = async (text) => {
    if (!text.trim() || loading) return;
    const userMsg = { role: "user", text };
    setMessages(m => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are StudyVault's AI Study Coach — a brilliant, encouraging tutor and productivity coach for students. Keep responses concise (under 200 words), educational, and motivating. Use emojis sparingly. Format with line breaks for readability. If creating quizzes or flashcards, format them clearly. If coaching productivity, be specific and actionable.`,
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.text }))
        })
      });
      const data = await resp.json();
      const reply = data.content?.find(b => b.type === "text")?.text || "Sorry, I couldn't respond right now.";
      setMessages(m => [...m, { role: "assistant", text: reply }]);
    } catch {
      setMessages(m => [...m, { role: "assistant", text: "Network error. Please try again." }]);
    }
    setLoading(false);
  };

  return (
    <div className="fadeIn" style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>AI Study Coach</div>
          <div style={{ fontSize: 13, color: COLORS.textSecondary }}>Your personal tutor & productivity advisor</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div className="pulse" style={{ width: 8, height: 8, background: COLORS.green, borderRadius: "50%" }} />
          <span style={{ fontSize: 12, color: COLORS.green }}>Online</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {quickPrompts.map(p => (
          <button key={p} onClick={() => send(p)} style={{ background: COLORS.bgCard2, border: `1px solid ${COLORS.border}`, borderRadius: 20, padding: "6px 12px", color: COLORS.textSecondary, fontSize: 11, cursor: "pointer", whiteSpace: "nowrap" }}>
            {p}
          </button>
        ))}
      </div>

      <div ref={chatRef} style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12, minHeight: 300, maxHeight: 380, padding: "4px 0" }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
            {m.role === "assistant" && (
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: COLORS.accentDim, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>🎓</div>
            )}
            <div style={{ maxWidth: "75%", background: m.role === "user" ? COLORS.accentDim : COLORS.bgCard2, border: `1px solid ${m.role === "user" ? COLORS.accentDim : COLORS.border}`, borderRadius: m.role === "user" ? "16px 4px 16px 16px" : "4px 16px 16px 16px", padding: "10px 14px", fontSize: 13, lineHeight: 1.6, color: m.role === "user" ? COLORS.accentGlow : COLORS.textPrimary, whiteSpace: "pre-wrap" }}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: COLORS.accentDim, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🎓</div>
            <div style={{ background: COLORS.bgCard2, border: `1px solid ${COLORS.border}`, borderRadius: "4px 16px 16px 16px", padding: "12px 16px", display: "flex", gap: 4 }}>
              {[0, 1, 2].map(i => <div key={i} className="pulse" style={{ width: 6, height: 6, background: COLORS.accent, borderRadius: "50%", animationDelay: `${i * 0.2}s` }} />)}
            </div>
          </div>
        )}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <textarea className="chat-input" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }} placeholder="Ask me anything... (Enter to send)" rows={1} style={{ flex: 1, resize: "none" }} />
        <button onClick={() => send(input)} className="btn-primary" style={{ padding: "10px 16px", flexShrink: 0 }}>↑</button>
      </div>
    </div>
  );
}

function Rooms({ onNotify }) {
  const [activeRoom, setActiveRoom] = useState(null);
  const [chatMsg, setChatMsg] = useState("");
  const [chatLog, setChatLog] = useState([
    { user: "StarBlazer", msg: "Anyone solving integrals tonight?", time: "2m ago" },
    { user: "QuantumMind", msg: "Just finished chapter 4 🔥", time: "1m ago" },
    { user: "NightOwl", msg: "Stay focused everyone 💪", time: "30s ago" },
  ]);

  const sendMsg = () => {
    if (!chatMsg.trim()) return;
    setChatLog(l => [...l, { user: "You", msg: chatMsg, time: "just now" }]);
    setChatMsg("");
  };

  const subjects = Object.fromEntries(SUBJECTS.map(s => [s.id, s]));

  if (activeRoom) {
    const room = ROOMS.find(r => r.id === activeRoom);
    const subj = subjects[room.subject];
    return (
      <div className="fadeIn" style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => setActiveRoom(null)} style={{ background: COLORS.bgCard2, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "6px 12px", color: COLORS.textSecondary, fontSize: 13, cursor: "pointer" }}>← Back</button>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{room.name}</div>
            <div style={{ fontSize: 12, color: COLORS.textSecondary }}>{subj?.icon} {subj?.name} · {room.members} studying now</div>
          </div>
          <span className="tag" style={{ background: COLORS.greenDim, color: COLORS.green, marginLeft: "auto" }}>● Live</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 16, flex: 1 }}>
          <div className="card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textSecondary }}>STUDYING NOW</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {LEADERBOARD.slice(0, room.members > 5 ? 5 : room.members).map((u, i) => {
                const states = ["📖 Studying", "☕ On break", "❓ Asking", "✅ Done", "💤 Idle"];
                return (
                  <div key={u.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", background: COLORS.bgCard2, borderRadius: 10, border: `1px solid ${COLORS.border}` }}>
                    <div className="avatar" style={{ background: u.color + "30", color: u.color, fontSize: 12 }}>{u.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{u.name}</div>
                      <div style={{ fontSize: 11, color: COLORS.textSecondary }}>{states[i % states.length]}</div>
                    </div>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: i < 3 ? COLORS.green : COLORS.amber }} />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textSecondary }}>LIVE CHAT</div>
            <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8, minHeight: 200 }}>
              {chatLog.map((c, i) => (
                <div key={i} style={{ fontSize: 12 }}>
                  <span style={{ color: COLORS.accent, fontWeight: 600 }}>{c.user}</span>
                  <span style={{ color: COLORS.textDim }}> {c.time}</span>
                  <div style={{ color: COLORS.textSecondary, marginTop: 2 }}>{c.msg}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4, borderTop: `1px solid ${COLORS.border}`, paddingTop: 8 }}>
              {["💪", "🔥", "✅", "🙌"].map(e => <button key={e} onClick={() => setChatLog(l => [...l, { user: "You", msg: e, time: "just now" }])} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer" }}>{e}</button>)}
              {["Stay focused", "You got this", "Keep going"].map(m => (
                <button key={m} onClick={() => setChatLog(l => [...l, { user: "You", msg: m, time: "just now" }])} style={{ background: COLORS.bgCard2, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "2px 8px", color: COLORS.textSecondary, fontSize: 10, cursor: "pointer" }}>{m}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <input className="input" value={chatMsg} onChange={e => setChatMsg(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMsg()} placeholder="Message..." style={{ flex: 1 }} />
              <button onClick={sendMsg} className="btn-primary" style={{ padding: "8px 12px" }}>↑</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fadeIn" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>Study Rooms</div>
          <div style={{ fontSize: 13, color: COLORS.textSecondary }}>Join a room or create your own</div>
        </div>
        <button className="btn-primary" onClick={() => onNotify("Room created! Share the invite link 🎉")}>+ Create Room</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {ROOMS.map(room => {
          const subj = subjects[room.subject];
          return (
            <div key={room.id} className="room-card" onClick={() => setActiveRoom(room.id)}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <div style={{ fontSize: 22 }}>{subj?.icon}</div>
                <div style={{ display: "flex", gap: 6 }}>
                  <span className="tag" style={{ background: COLORS.bgCard2, color: COLORS.textSecondary, border: `1px solid ${COLORS.border}` }}>{room.isPublic ? "🌍 Public" : "🔒 Private"}</span>
                  <span className="tag" style={{ background: COLORS.greenDim, color: COLORS.green }}>● Live</span>
                </div>
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{room.name}</div>
              <div style={{ fontSize: 12, color: COLORS.textSecondary, marginBottom: 10 }}>{subj?.name} · {room.theme}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: -4 }}>
                  {Array.from({ length: Math.min(5, room.members) }).map((_, i) => (
                    <div key={i} style={{ width: 24, height: 24, borderRadius: "50%", background: COLORS.accent + "40", border: `2px solid ${COLORS.bgCard}`, marginLeft: i > 0 ? -8 : 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10 }}>
                      {["SB", "QM", "NO", "CW", "AG"][i]}
                    </div>
                  ))}
                  {room.members > 5 && <div style={{ width: 24, height: 24, borderRadius: "50%", background: COLORS.bgCard2, border: `2px solid ${COLORS.bgCard}`, marginLeft: -8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: COLORS.textSecondary }}>+{room.members - 5}</div>}
                </div>
                <span style={{ fontSize: 12, color: COLORS.textDim }}>{room.members}/{room.max}</span>
              </div>
              <div className="progress-bar" style={{ marginTop: 8 }}>
                <div className="progress-fill" style={{ width: `${room.members / room.max * 100}%`, background: COLORS.accent }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Leaderboard() {
  const [period, setPeriod] = useState("weekly");
  return (
    <div className="fadeIn" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>Leaderboard</div>
          <div style={{ fontSize: 13, color: COLORS.textSecondary }}>Compete with scholars worldwide</div>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {["daily", "weekly", "monthly", "all-time"].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{ background: period === p ? COLORS.accentDim : "transparent", border: `1px solid ${period === p ? COLORS.accent : COLORS.border}`, borderRadius: 8, padding: "6px 12px", color: period === p ? COLORS.accentGlow : COLORS.textSecondary, fontSize: 11, fontWeight: 600, cursor: "pointer", textTransform: "capitalize" }}>{p}</button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 8 }}>
        {[LEADERBOARD[1], LEADERBOARD[0], LEADERBOARD[2]].map((u, idx) => {
          const medals = ["🥈", "🥇", "🥉"];
          const sizes = [80, 100, 80];
          const tops = [20, 0, 20];
          return (
            <div key={u.name} style={{ textAlign: "center", paddingTop: tops[idx] }}>
              <div style={{ fontSize: sizes[idx] === 100 ? 50 : 40 }}>{medals[idx]}</div>
              <div style={{ width: sizes[idx], height: sizes[idx], borderRadius: "50%", background: u.color + "25", border: `3px solid ${u.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 700, margin: "8px auto", color: u.color, boxShadow: `0 0 20px ${u.color}40` }}>{u.avatar}</div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{u.name}</div>
              <div style={{ fontSize: 12, color: COLORS.textSecondary }}>{u.xp.toLocaleString()} XP</div>
            </div>
          );
        })}
      </div>

      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        {LEADERBOARD.map((u, i) => (
          <div key={u.name} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 20px", borderBottom: i < LEADERBOARD.length - 1 ? `1px solid ${COLORS.border}` : "none", background: u.isUser ? `${COLORS.accentDim}50` : "transparent", transition: "background 0.2s" }}>
            <div style={{ width: 28, textAlign: "center", fontSize: 14, fontWeight: 700, color: i < 3 ? ["#f59e0b", "#c0c0c0", "#cd7f32"][i] : COLORS.textDim }}>#{u.rank}</div>
            <div className="avatar" style={{ background: u.color + "25", color: u.color, fontSize: 12, fontWeight: 700 }}>{u.avatar}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{u.name}</span>
                {u.isUser && <span className="tag" style={{ background: COLORS.accentDim, color: COLORS.accentGlow, fontSize: 10 }}>YOU</span>}
              </div>
              <div style={{ fontSize: 11, color: COLORS.textSecondary }}>🔥 {u.streak}d streak · ⏱ {u.hours}h focus</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: u.color }}>{u.xp.toLocaleString()}</div>
              <div style={{ fontSize: 10, color: COLORS.textDim }}>XP</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Challenges({ onNotify }) {
  const [challenges, setChallenges] = useState(CHALLENGES);
  const complete = (id) => {
    setChallenges(cs => cs.map(c => c.id === id ? { ...c, done: true } : c));
    const ch = challenges.find(c => c.id === id);
    onNotify(`Challenge complete! +${ch?.xp} XP earned 🎯`);
  };
  return (
    <div className="fadeIn" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>Daily Challenges</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {challenges.map(ch => (
          <div key={ch.id} className="card" style={{ opacity: ch.done ? 0.6 : 1, border: ch.done ? `1px solid ${COLORS.green}40` : `1px solid ${COLORS.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 26 }}>{ch.icon}</span>
              <div style={{ display: "flex", gap: 6 }}>
                <span className="tag" style={{ background: COLORS.bgCard2, color: COLORS.textSecondary, border: `1px solid ${COLORS.border}` }}>{ch.type}</span>
                {ch.done && <span className="tag" style={{ background: COLORS.greenDim, color: COLORS.green }}>✓ Done</span>}
              </div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{ch.title}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
              <span style={{ fontSize: 12, color: COLORS.amber }}>+{ch.xp} XP</span>
              <span style={{ fontSize: 11, color: COLORS.textDim }}>⏱ {ch.expires} left</span>
            </div>
            {!ch.done && <button className="btn-primary" onClick={() => complete(ch.id)} style={{ width: "100%", marginTop: 10, padding: "8px" }}>Start Challenge</button>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Pets({ onNotify }) {
  const [selected, setSelected] = useState(0);
  const pet = PETS[selected];
  return (
    <div className="fadeIn" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>Focus Pets</div>
      <div style={{ display: "flex", gap: 12 }}>
        {PETS.map((p, i) => (
          <div key={p.name} onClick={() => setSelected(i)} style={{ flex: 1, padding: 14, background: selected === i ? COLORS.accentDim : COLORS.bgCard2, border: `1px solid ${selected === i ? COLORS.accent : COLORS.border}`, borderRadius: 12, cursor: "pointer", textAlign: "center", transition: "all 0.2s" }}>
            <div style={{ fontSize: 28 }}>{p.emoji}</div>
            <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>{p.name}</div>
            <div style={{ fontSize: 11, color: COLORS.textSecondary }}>{p.stage}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ textAlign: "center", padding: 30 }}>
        <div className="float" style={{ fontSize: 80, marginBottom: 16 }}>{pet.emoji}</div>
        <div style={{ fontSize: 20, fontWeight: 700 }}>{pet.name}</div>
        <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 16 }}>Stage: {pet.stage} · Mood: {pet.mood === "happy" ? "😄 Happy" : "😢 Sad"}</div>
        <div style={{ marginBottom: 8, display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 12, color: COLORS.textSecondary }}>Growth</span>
          <span style={{ fontSize: 12, color: pet.color }}>{pet.xp}%</span>
        </div>
        <div className="progress-bar" style={{ height: 8 }}>
          <div className="progress-fill" style={{ width: `${pet.xp}%`, background: pet.color }} />
        </div>
        <div style={{ marginTop: 16, fontSize: 12, color: COLORS.textDim }}>
          Study more to help {pet.name} evolve! Next evolution at 100% growth.
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
        {[["5h", "Egg hatches", COLORS.amber], ["20h", "Teen form", COLORS.teal], ["100h", "Rare evolution", COLORS.accent]].map(([h, l, c]) => (
          <div key={h} className="stat-badge">
            <div style={{ fontSize: 18, fontWeight: 700, color: c }}>{h}</div>
            <div style={{ fontSize: 11, color: COLORS.textSecondary }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Achievements() {
  return (
    <div className="fadeIn" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>Achievements</div>
        <div style={{ fontSize: 13, color: COLORS.textSecondary }}>Hidden & discovered accomplishments</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {ACHIEVEMENTS.map(a => (
          <div key={a.id} className="card" style={{ opacity: a.earned ? 1 : 0.5, border: a.earned ? `1px solid ${COLORS.amber}40` : `1px solid ${COLORS.border}`, position: "relative", overflow: "hidden" }}>
            {a.secret && !a.earned && <div style={{ position: "absolute", top: 8, right: 8 }}><span className="tag" style={{ background: COLORS.bgCard2, color: COLORS.textDim, fontSize: 9 }}>SECRET</span></div>}
            <div style={{ fontSize: 32, marginBottom: 8 }}>{a.secret && !a.earned ? "🔒" : a.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{a.secret && !a.earned ? "???" : a.name}</div>
            <div style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 4 }}>{a.secret && !a.earned ? "Discover this secret achievement" : a.desc}</div>
            {a.earned && <div style={{ marginTop: 8 }}><span className="tag" style={{ background: COLORS.amberDim, color: COLORS.amber }}>✓ Earned</span></div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Sounds({ onNotify }) {
  const [sounds, setSounds] = useState(SOUNDS);
  const [vol, setVol] = useState(60);
  const toggle = (id) => setSounds(s => s.map(x => x.id === id ? { ...x, active: !x.active } : x));
  return (
    <div className="fadeIn" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>Sound Zones</div>
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.textSecondary }}>MASTER VOLUME</span>
          <span style={{ fontSize: 13, color: COLORS.accent }}>{vol}%</span>
        </div>
        <input type="range" min="0" max="100" value={vol} onChange={e => setVol(e.target.value)} style={{ width: "100%", accentColor: COLORS.accent }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
        {sounds.map(s => (
          <div key={s.id} onClick={() => toggle(s.id)} style={{ padding: 16, background: s.active ? COLORS.accentDim : COLORS.bgCard2, border: `1px solid ${s.active ? COLORS.accent : COLORS.border}`, borderRadius: 14, cursor: "pointer", textAlign: "center", transition: "all 0.2s" }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: s.active ? COLORS.accentGlow : COLORS.textSecondary }}>{s.name}</div>
            <div style={{ fontSize: 10, color: s.active ? COLORS.accent : COLORS.textDim, marginTop: 4 }}>{s.active ? "● Playing" : "○ Off"}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Subjects() {
  const [selected, setSelected] = useState(null);
  if (selected) {
    const s = SUBJECTS.find(x => x.id === selected);
    return (
      <div className="fadeIn" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => setSelected(null)} style={{ background: COLORS.bgCard2, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "6px 12px", color: COLORS.textSecondary, fontSize: 13, cursor: "pointer" }}>← Back</button>
          <div style={{ fontSize: 26 }}>{s.icon}</div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{s.name}</div>
            <div style={{ fontSize: 12, color: COLORS.textSecondary }}>🌍 {s.world}</div>
          </div>
        </div>
        <div className="card" style={{ background: `linear-gradient(135deg, ${s.color}20, ${COLORS.bgCard})`, border: `1px solid ${s.color}40`, textAlign: "center", padding: 40 }}>
          <div style={{ fontSize: 60 }}>{s.icon}</div>
          <div style={{ fontSize: 20, fontWeight: 700, marginTop: 12, color: s.color }}>{s.world}</div>
          <div style={{ fontSize: 13, color: COLORS.textSecondary, marginTop: 8 }}>Your immersive study kingdom</div>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 20 }}>
            <div className="stat-badge" style={{ minWidth: 80 }}><span style={{ fontSize: 20, fontWeight: 700, color: s.color }}>24h</span><span style={{ fontSize: 11, color: COLORS.textSecondary }}>Total</span></div>
            <div className="stat-badge" style={{ minWidth: 80 }}><span style={{ fontSize: 20, fontWeight: 700, color: s.color }}>7d</span><span style={{ fontSize: 11, color: COLORS.textSecondary }}>Streak</span></div>
            <div className="stat-badge" style={{ minWidth: 80 }}><span style={{ fontSize: 20, fontWeight: 700, color: s.color }}>82%</span><span style={{ fontSize: 11, color: COLORS.textSecondary }}>Mastery</span></div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="fadeIn" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>Subject Kingdoms</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
        {SUBJECTS.map(s => (
          <div key={s.id} onClick={() => setSelected(s.id)} style={{ padding: 20, background: `linear-gradient(135deg, ${s.color}15, ${COLORS.bgCard})`, border: `1px solid ${s.color}30`, borderRadius: 16, cursor: "pointer", transition: "all 0.25s" }} onMouseOver={e => e.currentTarget.style.borderColor = s.color} onMouseOut={e => e.currentTarget.style.borderColor = s.color + "30"}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</div>
            <div style={{ fontSize: 11, color: COLORS.textSecondary, marginTop: 2 }}>🌍 {s.world}</div>
            <div className="progress-bar" style={{ marginTop: 10 }}>
              <div className="progress-fill" style={{ width: `${40 + Math.random() * 50}%`, background: s.color }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const NAV = [
  { id: "room", label: "Study Room", icon: "🏠" },
  { id: "focus", label: "Focus Engine", icon: "⏱" },
  { id: "ai", label: "AI Coach", icon: "🎓" },
  { id: "rooms", label: "Study Rooms", icon: "👥" },
  { id: "leaderboard", label: "Leaderboard", icon: "🏆" },
  { id: "challenges", label: "Challenges", icon: "🎯" },
  { id: "pets", label: "Focus Pets", icon: "🐣" },
  { id: "achievements", label: "Achievements", icon: "🏅" },
  { id: "sounds", label: "Sound Zones", icon: "🎵" },
  { id: "subjects", label: "Subject Kingdoms", icon: "🌍" },
];

export default function StudyVault() {
  const [tab, setTab] = useState("room");
  const [focusMode, setFocusMode] = useState(false);
  const [lockerOpen, setLockerOpen] = useState(true);
  const [notification, setNotification] = useState(null);
  const [xp, setXp] = useState(15400);
  const [coins, setCoins] = useState(2840);
  const [streak, setStreak] = useState(14);

  const notify = (msg) => {
    setNotification(msg);
    setXp(x => x + 50);
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: COLORS.bg, fontFamily: "'Space Grotesk', sans-serif" }}>
      <style>{css}</style>
      {notification && <Notification msg={notification} onClose={() => setNotification(null)} />}

      <div style={{ width: 220, borderRight: `1px solid ${COLORS.border}`, display: "flex", flexDirection: "column", padding: "20px 12px", gap: 2, overflowY: "auto", flexShrink: 0 }}>
        <div style={{ padding: "0 4px 20px", borderBottom: `1px solid ${COLORS.border}`, marginBottom: 8 }}>
          <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5, background: `linear-gradient(135deg, ${COLORS.accentGlow}, ${COLORS.teal})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>StudyVault</div>
          <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 2 }}>Next-gen study ecosystem</div>
        </div>

        <div style={{ padding: "8px 4px", marginBottom: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <div className="avatar" style={{ background: COLORS.accentDim, color: COLORS.accentGlow, width: 32, height: 32, fontSize: 11 }}>YO</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textPrimary }}>You</div>
              <div style={{ fontSize: 11, color: COLORS.textSecondary }}>Rank #5</div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 4, marginBottom: 6 }}>
            {[[xp.toLocaleString(), "XP", COLORS.accent], [coins, "💰", COLORS.amber], [`${streak}d`, "🔥", COLORS.coral]].map(([v, l, c]) => (
              <div key={l} style={{ background: COLORS.bgCard2, borderRadius: 8, padding: "6px 4px", textAlign: "center" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: c }}>{v}</div>
                <div style={{ fontSize: 9, color: COLORS.textDim }}>{l}</div>
              </div>
            ))}
          </div>
          <div className="xp-bar"><div className="xp-fill" style={{ width: "62%" }} /></div>
        </div>

        {NAV.map(n => (
          <div key={n.id} className={`nav-item ${tab === n.id ? "active" : ""}`} onClick={() => setTab(n.id)}>
            <span style={{ fontSize: 16 }}>{n.icon}</span>
            <span>{n.label}</span>
            {n.id === "ai" && <span className="pulse" style={{ width: 6, height: 6, background: COLORS.green, borderRadius: "50%", marginLeft: "auto" }} />}
          </div>
        ))}

        <div style={{ marginTop: "auto", paddingTop: 12, borderTop: `1px solid ${COLORS.border}` }}>
          <div className="card2" style={{ padding: "10px 12px" }}>
            <div style={{ fontSize: 11, color: COLORS.textSecondary, marginBottom: 4 }}>GHOST MODE</div>
            <div style={{ fontSize: 12, color: COLORS.textDim, lineHeight: 1.5 }}>Watch top scholars' study patterns for inspiration.</div>
            <button className="btn-ghost" onClick={() => notify("Ghost mode activated! 👻")} style={{ width: "100%", marginTop: 8, fontSize: 11 }}>👻 Observe</button>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
        {tab === "room" && <StudyRoom3D focusMode={focusMode} setFocusMode={setFocusMode} lockerOpen={lockerOpen} setLockerOpen={setLockerOpen} />}
        {tab === "focus" && <FocusEngine onNotify={notify} />}
        {tab === "ai" && <AICoach onNotify={notify} />}
        {tab === "rooms" && <Rooms onNotify={notify} />}
        {tab === "leaderboard" && <Leaderboard />}
        {tab === "challenges" && <Challenges onNotify={notify} />}
        {tab === "pets" && <Pets onNotify={notify} />}
        {tab === "achievements" && <Achievements />}
        {tab === "sounds" && <Sounds onNotify={notify} />}
        {tab === "subjects" && <Subjects />}
      </div>
    </div>
  );
}
