import { useState, useEffect, useRef } from "react";

const SAFFRON = "#FF6B00";
const NAVY = "#1A237E";
const BG = "#F4F6FB";
const WHITE = "#FFFFFF";
const GREEN = "#22C55E";
const RED = "#EF4444";
const YELLOW = "#F59E0B";

const screens = ["splash","language","carousel","login","dashboard","papers","mocktest","exam","result","chatbot","profile"];

const carouselSlides = [
  { icon: "📝", title: "Mock Tests", desc: "Real exam jaise practice karo — Timer, Negative Marking, Auto Submit sab kuch!" },
  { icon: "🤖", title: "AI Doubt Solver", desc: "Koi bhi doubt? Aarambh AI ko poochho — instant step-by-step solution milega!" },
  { icon: "💡", title: "Memory Shots", desc: "Sirf 1 minute mein 5 quick questions — travel karte waqt bhi padhai!" },
];

const exams = ["SSC CGL", "UPSC CSE", "Railway NTPC", "State PCS", "Banking PO", "Delhi Police"];

const questions = [
  { q: "Bharat ka Rashtrapita kaun hai?", opts: ["Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Patel", "Subhash Bose"], ans: 1 },
  { q: "1 + 1 × 0 = ?", opts: ["0", "1", "2", "11"], ans: 1 },
  { q: "Bharat ki rajdhani kya hai?", opts: ["Mumbai", "Kolkata", "New Delhi", "Chennai"], ans: 2 },
  { q: "Vishwa ka sabse bada mahasagar kaun sa hai?", opts: ["Atlantic", "Indian", "Arctic", "Pacific"], ans: 3 },
  { q: "Oxygen ka chemical symbol kya hai?", opts: ["O2", "O", "Ox", "Om"], ans: 1 },
];

const chatReplies = [
  "Bilkul! Is sawaal ka jawab hai: पहले concept clear karo, phir practice karo. Step by step samjhata hoon! 🎯",
  "Ye ek bahut achha sawaal hai! Shortcut trick yeh hai ki pehle options eliminate karo jo clearly galat hain. ✅",
  "Aarambh AI yahan hai! Is topic mein 3 cheezein yaad rakhni chahiye: Formula, Concept, aur Practice. 📚",
  "Great question! Iska jawab directly related hai aapke SSC syllabus se. Explanation dekhte hain... 🔍",
];

export default function AarambhApp() {
  const [screen, setScreen] = useState("splash");
  const [lang, setLang] = useState("hi");
  const [slide, setSlide] = useState(0);
  const [selectedExam, setSelectedExam] = useState("");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [timer, setTimer] = useState(300);
  const [submitted, setSubmitted] = useState(false);
  const [chatMsg, setChatMsg] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { from: "bot", text: "Namaste! Main Aarambh AI hoon 🤖 Apna doubt poochho!" }
  ]);
  const [activeTab, setActiveTab] = useState("home");
  const timerRef = useRef(null);
  const chatEndRef = useRef(null);

  // Splash auto-navigate
  useEffect(() => {
    if (screen === "splash") {
      const t = setTimeout(() => setScreen("language"), 2500);
      return () => clearTimeout(t);
    }
  }, [screen]);

  // Timer for exam
  useEffect(() => {
    if (screen === "exam" && !submitted) {
      timerRef.current = setInterval(() => {
        setTimer(t => {
          if (t <= 1) { clearInterval(timerRef.current); handleSubmit(); return 0; }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [screen, submitted]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const go = (s) => { setScreen(s); if (s === "exam") { setTimer(300); setAnswers({}); setMarked({}); setCurrentQ(0); setSubmitted(false); } };
  const navTo = (tab) => { setActiveTab(tab); if (tab === "home") go("dashboard"); else if (tab === "papers") go("papers"); else if (tab === "tests") go("mocktest"); else if (tab === "chatbot") go("chatbot"); else if (tab === "profile") go("profile"); };

  const handleSubmit = () => { clearInterval(timerRef.current); setSubmitted(true); go("result"); };

  const score = Object.entries(answers).filter(([i, a]) => questions[i].ans === a).length;
  const wrong = Object.entries(answers).filter(([i, a]) => questions[i].ans !== a).length;
  const skipped = questions.length - Object.keys(answers).length;

  const sendChat = () => {
    if (!chatMsg.trim()) return;
    const userMsg = chatMsg;
    setChatHistory(h => [...h, { from: "user", text: userMsg }]);
    setChatMsg("");
    setTimeout(() => {
      setChatHistory(h => [...h, { from: "bot", text: chatReplies[Math.floor(Math.random() * chatReplies.length)] }]);
    }, 900);
  };

  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const Shell = ({ children, showNav = true }) => (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: BG, minHeight: "100vh", maxWidth: 420, margin: "0 auto", position: "relative", display: "flex", flexDirection: "column", boxShadow: "0 0 40px rgba(0,0,0,0.15)" }}>
      <div style={{ flex: 1, overflowY: "auto", paddingBottom: showNav ? 70 : 0 }}>{children}</div>
      {showNav && (
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 420, background: WHITE, borderTop: "1px solid #eee", display: "flex", justifyContent: "space-around", padding: "8px 0", zIndex: 100 }}>
          {[["🏠","home","Home"],["📄","papers","Papers"],["📝","tests","Tests"],["🤖","chatbot","AI"],["👤","profile","Profile"]].map(([icon,tab,label]) => (
            <button key={tab} onClick={() => navTo(tab)} style={{ background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer", color: activeTab === tab ? SAFFRON : "#999", fontSize: 10, gap: 2 }}>
              <span style={{ fontSize: 20 }}>{icon}</span>{label}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  // ── SCREENS ──

  if (screen === "splash") return (
    <div style={{ background: `linear-gradient(135deg, ${SAFFRON}, #FF8C00)`, minHeight: "100vh", maxWidth: 420, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 0 40px rgba(0,0,0,0.2)" }}>
      <div style={{ fontSize: 72, animation: "pulse 1s infinite" }}>📚</div>
      <div style={{ color: WHITE, fontSize: 38, fontWeight: 900, letterSpacing: 1, marginTop: 16 }}>Aarambh</div>
      <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 14, marginTop: 8, fontStyle: "italic" }}>सफलता की शुरुआत यहाँ से</div>
      <div style={{ marginTop: 48, display: "flex", gap: 8 }}>
        {[0,1,2].map(i => <div key={i} style={{ width: i === 0 ? 24 : 8, height: 8, borderRadius: 4, background: "rgba(255,255,255,0.6)", animation: `blink ${i*0.3+0.5}s infinite` }} />)}
      </div>
      <style>{`@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}} @keyframes blink{0%,100%{opacity:0.4}50%{opacity:1}}`}</style>
    </div>
  );

  if (screen === "language") return (
    <Shell showNav={false}>
      <div style={{ padding: 32, minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: 48, textAlign: "center" }}>🌐</div>
        <div style={{ fontSize: 24, fontWeight: 800, color: NAVY, textAlign: "center", marginTop: 16 }}>Apni Bhasha Chunein</div>
        <div style={{ color: "#666", textAlign: "center", marginTop: 8 }}>Choose Your Language</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 40 }}>
          {[["🇮🇳", "हिंदी", "Hindi", "hi"], ["🇬🇧", "English", "English", "en"]].map(([flag, label, sub, code]) => (
            <button key={code} onClick={() => { setLang(code); go("carousel"); }} style={{ background: lang === code ? `linear-gradient(135deg, ${SAFFRON}, #FF8C00)` : WHITE, color: lang === code ? WHITE : NAVY, border: `2px solid ${lang === code ? SAFFRON : "#e0e0e0"}`, borderRadius: 16, padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, cursor: "pointer", fontSize: 18, fontWeight: 700, transition: "all 0.2s" }}>
              <span style={{ fontSize: 32 }}>{flag}</span>
              <div style={{ textAlign: "left" }}><div>{label}</div><div style={{ fontSize: 12, fontWeight: 400, opacity: 0.7 }}>{sub}</div></div>
            </button>
          ))}
        </div>
      </div>
    </Shell>
  );

  if (screen === "carousel") return (
    <Shell showNav={false}>
      <div style={{ padding: 24, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
          <div style={{ fontSize: 80 }}>{carouselSlides[slide].icon}</div>
          <div style={{ fontSize: 26, fontWeight: 800, color: NAVY, marginTop: 24 }}>{carouselSlides[slide].title}</div>
          <div style={{ color: "#666", marginTop: 12, lineHeight: 1.7, fontSize: 15 }}>{carouselSlides[slide].desc}</div>
          <div style={{ display: "flex", gap: 8, marginTop: 32 }}>
            {carouselSlides.map((_, i) => <div key={i} style={{ width: i === slide ? 24 : 8, height: 8, borderRadius: 4, background: i === slide ? SAFFRON : "#ddd", transition: "all 0.3s" }} />)}
          </div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {slide < 2 ? (
            <>
              <button onClick={() => go("login")} style={{ flex: 1, padding: "14px", border: `2px solid ${SAFFRON}`, borderRadius: 12, background: WHITE, color: SAFFRON, fontWeight: 700, cursor: "pointer" }}>Skip</button>
              <button onClick={() => setSlide(s => s + 1)} style={{ flex: 2, padding: "14px", border: "none", borderRadius: 12, background: SAFFRON, color: WHITE, fontWeight: 700, cursor: "pointer", fontSize: 16 }}>Next →</button>
            </>
          ) : (
            <button onClick={() => go("login")} style={{ flex: 1, padding: "14px", border: "none", borderRadius: 12, background: SAFFRON, color: WHITE, fontWeight: 700, cursor: "pointer", fontSize: 16 }}>Shuru Karein 🚀</button>
          )}
        </div>
      </div>
    </Shell>
  );

  if (screen === "login") return (
    <Shell showNav={false}>
      <div style={{ background: `linear-gradient(135deg, ${SAFFRON}, #FF8C00)`, padding: "40px 24px 32px", borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }}>
        <div style={{ fontSize: 40, textAlign: "center" }}>📚</div>
        <div style={{ color: WHITE, fontSize: 24, fontWeight: 800, textAlign: "center", marginTop: 8 }}>Aarambh</div>
        <div style={{ color: "rgba(255,255,255,0.8)", textAlign: "center", fontSize: 13 }}>Apna account login karein</div>
      </div>
      <div style={{ padding: 24 }}>
        <div style={{ marginBottom: 16 }}>
          {[["📱", "Mobile Number ya Email"], ["🔒", "Password"]].map(([icon, ph], i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, background: WHITE, border: "1.5px solid #e0e0e0", borderRadius: 12, padding: "14px 16px", marginBottom: 12 }}>
              <span>{icon}</span><input placeholder={ph} type={i === 1 ? "password" : "text"} style={{ border: "none", outline: "none", flex: 1, fontSize: 15, color: "#333" }} />
            </div>
          ))}
        </div>
        <div style={{ textAlign: "right", color: SAFFRON, fontSize: 13, marginBottom: 20, cursor: "pointer" }}>Forgot Password?</div>
        <button onClick={() => { setActiveTab("home"); go("dashboard"); }} style={{ width: "100%", padding: "15px", background: SAFFRON, color: WHITE, border: "none", borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: "pointer" }}>Login करें 🚀</button>
        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
          <div style={{ flex: 1, height: 1, background: "#eee" }} /><span style={{ color: "#999", fontSize: 13 }}>OR</span><div style={{ flex: 1, height: 1, background: "#eee" }} />
        </div>
        <button style={{ width: "100%", padding: "14px", background: WHITE, border: "1.5px solid #e0e0e0", borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
          <span style={{ fontSize: 20 }}>🇬</span> Continue with Google
        </button>
        <div style={{ textAlign: "center", marginTop: 20, color: "#666", fontSize: 14 }}>Account nahi hai? <span style={{ color: SAFFRON, fontWeight: 700, cursor: "pointer" }} onClick={() => go("login")}>Register karein</span></div>

        {/* Exam Selection */}
        <div style={{ marginTop: 28, background: WHITE, borderRadius: 16, padding: 20, border: "1.5px solid #e8e8e8" }}>
          <div style={{ fontWeight: 700, color: NAVY, marginBottom: 12 }}>🎯 Apni Exam Chunein</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {exams.map(e => (
              <button key={e} onClick={() => setSelectedExam(e)} style={{ padding: "8px 14px", borderRadius: 20, border: `1.5px solid ${selectedExam === e ? SAFFRON : "#e0e0e0"}`, background: selectedExam === e ? SAFFRON : WHITE, color: selectedExam === e ? WHITE : "#555", fontSize: 13, cursor: "pointer", fontWeight: selectedExam === e ? 700 : 400 }}>{e}</button>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );

  if (screen === "dashboard") return (
    <Shell>
      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${NAVY}, #283593)`, padding: "20px 20px 24px", borderBottomLeftRadius: 24, borderBottomRightRadius: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div><div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}>Namaste 👋</div><div style={{ color: WHITE, fontSize: 20, fontWeight: 800 }}>Rahul Kumar</div></div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ fontSize: 24, cursor: "pointer" }}>🔔</span>
            <div style={{ width: 40, height: 40, borderRadius: 20, background: SAFFRON, display: "flex", alignItems: "center", justifyContent: "center", color: WHITE, fontWeight: 800 }}>R</div>
          </div>
        </div>
        {/* Goal tracker */}
        <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: 14, padding: "14px 16px", marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ color: WHITE, fontWeight: 600, fontSize: 13 }}>🎯 Aaj ka Goal</span>
            <span style={{ color: SAFFRON, fontWeight: 800 }}>80%</span>
          </div>
          <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 8, height: 8 }}>
            <div style={{ width: "80%", height: 8, borderRadius: 8, background: `linear-gradient(90deg, ${SAFFRON}, #FFAB40)` }} />
          </div>
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 6 }}>4/5 tasks complete ✅</div>
        </div>
      </div>

      <div style={{ padding: 20 }}>
        {/* Quick Actions */}
        <div style={{ fontWeight: 800, color: NAVY, fontSize: 16, marginBottom: 14 }}>⚡ Quick Actions</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
          {[["📄","Previous Papers", SAFFRON, () => { setActiveTab("papers"); go("papers"); }],["📝","Mock Tests","#7C3AED", () => { setActiveTab("tests"); go("mocktest"); }],["🤖","AI Chatbot", GREEN, () => { setActiveTab("chatbot"); go("chatbot"); }],["📊","My Results","#0EA5E9", () => go("result")]].map(([icon, label, color, action]) => (
            <button key={label} onClick={action} style={{ background: WHITE, border: "none", borderRadius: 16, padding: "18px 12px", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, cursor: "pointer", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", transition: "transform 0.15s" }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{icon}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: NAVY, textAlign: "center" }}>{label}</div>
            </button>
          ))}
        </div>

        {/* Memory Shots */}
        <div style={{ background: `linear-gradient(135deg, #FFF7ED, #FFEDD5)`, border: `1.5px solid #FED7AA`, borderRadius: 16, padding: 16, marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><div style={{ fontWeight: 800, color: NAVY, fontSize: 15 }}>💡 Memory Shots</div><div style={{ color: "#666", fontSize: 12, marginTop: 4 }}>Daily 5 Questions – 1 min mein!</div></div>
            <button onClick={() => { setActiveTab("tests"); go("exam"); }} style={{ background: SAFFRON, color: WHITE, border: "none", borderRadius: 10, padding: "10px 16px", fontWeight: 700, cursor: "pointer", fontSize: 13 }}>Start →</button>
          </div>
        </div>

        {/* Leaderboard */}
        <div style={{ fontWeight: 800, color: NAVY, fontSize: 16, marginBottom: 14 }}>🏆 Weekly Leaderboard</div>
        <div style={{ background: WHITE, borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
          {[["🥇","Priya Sharma","2450","Delhi"],["🥈","Amit Singh","2380","UP"],["🥉","You – Rahul","2210","Bihar"]].map(([medal, name, score, state], i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderBottom: i < 2 ? "1px solid #f5f5f5" : "none", background: i === 2 ? "#FFF7ED" : WHITE }}>
              <span style={{ fontSize: 20 }}>{medal}</span>
              <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 14, color: i === 2 ? SAFFRON : NAVY }}>{name}</div><div style={{ fontSize: 11, color: "#999" }}>{state}</div></div>
              <div style={{ fontWeight: 800, color: SAFFRON }}>{score}</div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );

  if (screen === "papers") return (
    <Shell>
      <div style={{ background: `linear-gradient(135deg, ${NAVY}, #283593)`, padding: "20px 20px 28px", borderBottomLeftRadius: 24, borderBottomRightRadius: 24 }}>
        <div style={{ color: WHITE, fontSize: 20, fontWeight: 800 }}>📄 Previous Year Papers</div>
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, marginTop: 4 }}>Exam-wise practice karo</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,0.15)", borderRadius: 12, padding: "12px 16px", marginTop: 16 }}>
          <span>🔍</span><input placeholder="Paper khojo..." style={{ background: "none", border: "none", color: WHITE, outline: "none", flex: 1, fontSize: 14 }} />
        </div>
      </div>
      <div style={{ padding: 20 }}>
        {/* Filter chips */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4, marginBottom: 20 }}>
          {["All","SSC","Railway","UPSC","Banking"].map((f, i) => (
            <button key={f} style={{ padding: "8px 16px", borderRadius: 20, border: "none", background: i === 0 ? SAFFRON : WHITE, color: i === 0 ? WHITE : "#666", fontWeight: 600, fontSize: 13, cursor: "pointer", whiteSpace: "nowrap", boxShadow: "0 1px 6px rgba(0,0,0,0.08)" }}>{f}</button>
          ))}
        </div>
        {/* Paper cards */}
        {[["SSC CGL 2023","100 Questions • 60 Min","Medium 🟡"],["SSC CHSL 2022","75 Questions • 45 Min","Easy 🟢"],["RRB NTPC 2021","120 Questions • 90 Min","Hard 🔴"],["UPSC Prelims 2023","100 Questions • 120 Min","Hard 🔴"]].map(([name, meta, diff]) => (
          <div key={name} style={{ background: WHITE, borderRadius: 16, padding: 16, marginBottom: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: `${SAFFRON}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>📋</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: NAVY, fontSize: 14 }}>{name}</div>
              <div style={{ color: "#999", fontSize: 12, marginTop: 2 }}>{meta}</div>
              <div style={{ fontSize: 11, marginTop: 4 }}>{diff}</div>
            </div>
            <button onClick={() => go("exam")} style={{ background: SAFFRON, color: WHITE, border: "none", borderRadius: 10, padding: "10px 14px", fontWeight: 700, cursor: "pointer", fontSize: 13 }}>Solve →</button>
          </div>
        ))}
      </div>
    </Shell>
  );

  if (screen === "mocktest") return (
    <Shell>
      <div style={{ background: `linear-gradient(135deg, #7C3AED, #6D28D9)`, padding: "20px 20px 28px", borderBottomLeftRadius: 24, borderBottomRightRadius: 24 }}>
        <div style={{ color: WHITE, fontSize: 20, fontWeight: 800 }}>📝 Mock Tests</div>
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, marginTop: 4 }}>Real exam experience lo</div>
      </div>
      <div style={{ padding: 20 }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 20, overflowX: "auto" }}>
          {["Full Test","Subject Wise","Chapter Wise"].map((t, i) => (
            <button key={t} style={{ padding: "8px 16px", borderRadius: 20, border: "none", background: i === 0 ? "#7C3AED" : WHITE, color: i === 0 ? WHITE : "#666", fontWeight: 600, fontSize: 13, cursor: "pointer", whiteSpace: "nowrap" }}>{t}</button>
          ))}
        </div>
        {[["SSC CGL Full Mock #45","100 Q • 60 Min • -0.5 Marking","🟡 Medium"],["Railway NTPC Mock #12","120 Q • 90 Min • -0.33 Marking","🟢 Easy"],["UPSC GS Prelims Mock #8","100 Q • 120 Min • -0.33 Marking","🔴 Hard"]].map(([name, meta, diff]) => (
          <div key={name} style={{ background: WHITE, borderRadius: 16, padding: 16, marginBottom: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div style={{ fontWeight: 700, color: NAVY, fontSize: 14, flex: 1 }}>{name}</div>
              <span style={{ fontSize: 12 }}>{diff}</span>
            </div>
            <div style={{ color: "#999", fontSize: 12, marginBottom: 12 }}>{meta}</div>
            <button onClick={() => go("exam")} style={{ width: "100%", padding: "12px", background: `linear-gradient(135deg, #7C3AED, #6D28D9)`, color: WHITE, border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer" }}>Start Test 🚀</button>
          </div>
        ))}
      </div>
    </Shell>
  );

  if (screen === "exam") return (
    <div style={{ fontFamily: "'Segoe UI',sans-serif", background: BG, minHeight: "100vh", maxWidth: 420, margin: "0 auto", boxShadow: "0 0 40px rgba(0,0,0,0.15)" }}>
      {/* Exam header */}
      <div style={{ background: NAVY, padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ color: WHITE, fontWeight: 700, fontSize: 14 }}>SSC CGL Mock #45</div>
        <div style={{ background: timer < 60 ? RED : timer < 120 ? YELLOW : GREEN, color: WHITE, borderRadius: 20, padding: "6px 14px", fontWeight: 800, fontSize: 15 }}>⏱ {fmt(timer)}</div>
        <button onClick={handleSubmit} style={{ background: SAFFRON, color: WHITE, border: "none", borderRadius: 8, padding: "8px 12px", fontWeight: 700, cursor: "pointer", fontSize: 13 }}>Submit</button>
      </div>

      {/* Progress */}
      <div style={{ background: "#e8eaf6", height: 4 }}><div style={{ width: `${((currentQ + 1) / questions.length) * 100}%`, height: 4, background: SAFFRON, transition: "width 0.3s" }} /></div>

      <div style={{ padding: 16 }}>
        {/* Question */}
        <div style={{ background: WHITE, borderRadius: 16, padding: 20, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 16 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            <div style={{ background: SAFFRON, color: WHITE, borderRadius: 10, padding: "4px 10px", fontWeight: 800, fontSize: 14, flexShrink: 0 }}>Q{currentQ + 1}</div>
            <div style={{ fontWeight: 600, color: "#222", lineHeight: 1.6, fontSize: 15 }}>{questions[currentQ].q}</div>
          </div>
          <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
            {questions[currentQ].opts.map((opt, i) => (
              <button key={i} onClick={() => setAnswers(a => ({ ...a, [currentQ]: i }))} style={{ textAlign: "left", padding: "14px 16px", borderRadius: 12, border: `2px solid ${answers[currentQ] === i ? SAFFRON : "#e8e8e8"}`, background: answers[currentQ] === i ? "#FFF7ED" : WHITE, cursor: "pointer", fontWeight: answers[currentQ] === i ? 700 : 400, color: answers[currentQ] === i ? SAFFRON : "#333", fontSize: 14, display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, border: `2px solid ${answers[currentQ] === i ? SAFFRON : "#ddd"}`, background: answers[currentQ] === i ? SAFFRON : "transparent", display: "flex", alignItems: "center", justifyContent: "center", color: WHITE, fontWeight: 800, fontSize: 12, flexShrink: 0 }}>{answers[currentQ] === i ? "✓" : String.fromCharCode(65 + i)}</div>
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Mark for review */}
        <button onClick={() => setMarked(m => ({ ...m, [currentQ]: !m[currentQ] }))} style={{ width: "100%", padding: "12px", background: marked[currentQ] ? YELLOW : WHITE, color: marked[currentQ] ? WHITE : "#666", border: `1.5px solid ${marked[currentQ] ? YELLOW : "#ddd"}`, borderRadius: 12, fontWeight: 600, cursor: "pointer", marginBottom: 16 }}>⭐ {marked[currentQ] ? "Marked for Review" : "Mark for Review"}</button>

        {/* Navigation */}
        <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
          <button onClick={() => setCurrentQ(q => Math.max(0, q - 1))} disabled={currentQ === 0} style={{ flex: 1, padding: "13px", borderRadius: 12, border: "1.5px solid #ddd", background: WHITE, color: currentQ === 0 ? "#ccc" : NAVY, fontWeight: 700, cursor: currentQ === 0 ? "not-allowed" : "pointer" }}>← Prev</button>
          <button onClick={() => setCurrentQ(q => Math.min(questions.length - 1, q + 1))} disabled={currentQ === questions.length - 1} style={{ flex: 1, padding: "13px", borderRadius: 12, border: "none", background: currentQ === questions.length - 1 ? "#ccc" : SAFFRON, color: WHITE, fontWeight: 700, cursor: currentQ === questions.length - 1 ? "not-allowed" : "pointer" }}>Next →</button>
        </div>

        {/* Question bubbles */}
        <div style={{ background: WHITE, borderRadius: 16, padding: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#666", marginBottom: 10 }}>Question Navigator</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {questions.map((_, i) => (
              <button key={i} onClick={() => setCurrentQ(i)} style={{ width: 36, height: 36, borderRadius: 8, border: "none", background: i === currentQ ? NAVY : answers[i] !== undefined ? GREEN : marked[i] ? YELLOW : "#f0f0f0", color: i === currentQ || answers[i] !== undefined ? WHITE : marked[i] ? WHITE : "#666", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>{i + 1}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 12, fontSize: 11, color: "#888" }}>
            <span><span style={{ display: "inline-block", width: 10, height: 10, borderRadius: 2, background: GREEN, marginRight: 4 }} />Done</span>
            <span><span style={{ display: "inline-block", width: 10, height: 10, borderRadius: 2, background: YELLOW, marginRight: 4 }} />Review</span>
            <span><span style={{ display: "inline-block", width: 10, height: 10, borderRadius: 2, background: "#f0f0f0", marginRight: 4 }} />Pending</span>
          </div>
        </div>
      </div>
    </div>
  );

  if (screen === "result") return (
    <Shell showNav={false}>
      <div style={{ background: `linear-gradient(135deg, ${NAVY}, #1565C0)`, padding: "32px 24px 60px", textAlign: "center" }}>
        <div style={{ color: WHITE, fontSize: 22, fontWeight: 800 }}>🏆 Result Card</div>
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, marginTop: 4 }}>SSC CGL Mock Test #45</div>
      </div>
      <div style={{ padding: "0 20px", marginTop: -40 }}>
        <div style={{ background: WHITE, borderRadius: 24, boxShadow: "0 8px 32px rgba(0,0,0,0.12)", padding: 24, textAlign: "center" }}>
          <div style={{ width: 80, height: 80, borderRadius: 40, background: SAFFRON, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto -16px", border: "4px solid WHITE", position: "relative", zIndex: 1 }}>👤</div>
          <div style={{ paddingTop: 24, fontWeight: 800, color: NAVY, fontSize: 18 }}>Rahul Kumar</div>
          <div style={{ color: "#999", fontSize: 13 }}>{selectedExam || "SSC CGL"} • {new Date().toLocaleDateString("hi-IN")}</div>

          {/* Score circle */}
          <div style={{ margin: "20px auto", width: 120, height: 120, borderRadius: 60, background: `conic-gradient(${SAFFRON} ${score * 72}deg, #f0f0f0 0deg)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 90, height: 90, borderRadius: 45, background: WHITE, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: SAFFRON }}>{score}/{questions.length}</div>
              <div style={{ fontSize: 11, color: "#999" }}>Score</div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-around", marginBottom: 20 }}>
            {[[GREEN,"✅","Correct",score],[RED,"❌","Wrong",wrong],["#999","⏭","Skipped",skipped]].map(([color, icon, label, val]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 900, color }}>{val}</div>
                <div style={{ fontSize: 11, color: "#999" }}>{icon} {label}</div>
              </div>
            ))}
          </div>

          <div style={{ background: "#FFF7ED", borderRadius: 12, padding: "12px 16px", marginBottom: 16 }}>
            <div style={{ fontWeight: 800, color: NAVY, fontSize: 16 }}>🥇 Rank: 24 / 1500</div>
            <div style={{ color: GREEN, fontWeight: 700, fontSize: 13, marginTop: 4 }}>Top 2% Students! 🔥</div>
          </div>

          <div style={{ background: "#F0FDF4", borderRadius: 12, padding: "12px 16px", marginBottom: 20, textAlign: "left" }}>
            <div style={{ fontWeight: 700, color: NAVY, fontSize: 13, marginBottom: 6 }}>🤖 AI Feedback</div>
            <div style={{ color: "#555", fontSize: 13, lineHeight: 1.6 }}>Aapka GK strong hai! ✅<br />Math mein thoda aur focus karein. ⚠️<br />Practice consistency maintain rakho! 💪</div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ flex: 1, padding: "13px", background: SAFFRON, color: WHITE, border: "none", borderRadius: 12, fontWeight: 700, cursor: "pointer" }}>📤 Share</button>
            <button onClick={() => { setActiveTab("home"); go("dashboard"); }} style={{ flex: 1, padding: "13px", background: WHITE, color: NAVY, border: `2px solid ${NAVY}`, borderRadius: 12, fontWeight: 700, cursor: "pointer" }}>🏠 Home</button>
          </div>
        </div>

        <button onClick={() => go("exam")} style={{ width: "100%", marginTop: 16, padding: "14px", background: WHITE, color: "#666", border: "1.5px solid #ddd", borderRadius: 12, fontWeight: 600, cursor: "pointer" }}>📋 Review Answers</button>
      </div>
      <div style={{ height: 32 }} />
    </Shell>
  );

  if (screen === "chatbot") return (
    <Shell>
      <div style={{ background: `linear-gradient(135deg, ${GREEN}, #16A34A)`, padding: "20px 20px 24px", borderBottomLeftRadius: 24, borderBottomRightRadius: 24 }}>
        <div style={{ color: WHITE, fontSize: 20, fontWeight: 800 }}>🤖 AI Doubt Solver</div>
        <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, marginTop: 4 }}>Koi bhi doubt poochho — instant jawab!</div>
        <div style={{ display: "flex", gap: 8, marginTop: 14, overflowX: "auto" }}>
          {["SSC GK syllabus?","Math shortcuts?","English grammar tips?"].map(s => (
            <button key={s} onClick={() => { setChatHistory(h => [...h, { from: "user", text: s }]); setTimeout(() => setChatHistory(h => [...h, { from: "bot", text: chatReplies[Math.floor(Math.random() * chatReplies.length)] }]), 800); }} style={{ background: "rgba(255,255,255,0.2)", border: "none", color: WHITE, borderRadius: 20, padding: "8px 14px", fontSize: 12, cursor: "pointer", whiteSpace: "nowrap" }}>{s}</button>
          ))}
        </div>
      </div>
      <div style={{ padding: "16px 16px 80px", display: "flex", flexDirection: "column", gap: 12 }}>
        {chatHistory.map((msg, i) => (
          <div key={i} style={{ display: "flex", justifyContent: msg.from === "user" ? "flex-end" : "flex-start", gap: 8 }}>
            {msg.from === "bot" && <div style={{ width: 32, height: 32, borderRadius: 16, background: GREEN, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>🤖</div>}
            <div style={{ maxWidth: "75%", background: msg.from === "user" ? SAFFRON : WHITE, color: msg.from === "user" ? WHITE : "#333", borderRadius: msg.from === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px", padding: "12px 14px", fontSize: 14, lineHeight: 1.6, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>{msg.text}</div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>
      {/* Chat input - fixed */}
      <div style={{ position: "fixed", bottom: 60, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 420, background: WHITE, borderTop: "1px solid #eee", padding: "12px 16px", display: "flex", gap: 10, zIndex: 99 }}>
        <input value={chatMsg} onChange={e => setChatMsg(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat()} placeholder="Apna sawaal likho..." style={{ flex: 1, border: "1.5px solid #e0e0e0", borderRadius: 24, padding: "12px 16px", outline: "none", fontSize: 14 }} />
        <button style={{ width: 44, height: 44, borderRadius: 22, border: "none", background: "#eee", cursor: "pointer", fontSize: 18 }}>🎤</button>
        <button onClick={sendChat} style={{ width: 44, height: 44, borderRadius: 22, border: "none", background: SAFFRON, color: WHITE, cursor: "pointer", fontSize: 20 }}>→</button>
      </div>
    </Shell>
  );

  if (screen === "profile") return (
    <Shell>
      <div style={{ background: `linear-gradient(135deg, ${SAFFRON}, #FF8C00)`, padding: "32px 24px 48px", textAlign: "center" }}>
        <div style={{ width: 80, height: 80, borderRadius: 40, background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto", border: `4px solid rgba(255,255,255,0.4)` }}>👤</div>
        <div style={{ color: WHITE, fontSize: 20, fontWeight: 800, marginTop: 12 }}>Rahul Kumar</div>
        <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>📱 +91 98765 43210</div>
        <div style={{ display: "inline-block", background: "rgba(255,255,255,0.25)", color: WHITE, borderRadius: 20, padding: "6px 16px", fontSize: 13, fontWeight: 700, marginTop: 8 }}>🎯 {selectedExam || "SSC CGL"} 2025</div>
      </div>
      <div style={{ padding: "0 20px", marginTop: -24 }}>
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          {[["5","Tests Given"],["72%","Avg Score"],["24","Best Rank"]].map(([val, label]) => (
            <div key={label} style={{ flex: 1, background: WHITE, borderRadius: 14, padding: "14px 8px", textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
              <div style={{ fontSize: 20, fontWeight: 900, color: SAFFRON }}>{val}</div>
              <div style={{ fontSize: 11, color: "#999", marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Streak */}
        <div style={{ background: WHITE, borderRadius: 16, padding: 16, marginBottom: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontWeight: 700, color: NAVY }}>🔥 Study Streak</div>
            <div style={{ color: SAFFRON, fontWeight: 800 }}>12 Days!</div>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            {Array(14).fill(0).map((_, i) => (
              <div key={i} style={{ flex: 1, height: 28, borderRadius: 4, background: i < 12 ? (i < 8 ? `${SAFFRON}CC` : SAFFRON) : "#f0f0f0" }} />
            ))}
          </div>
        </div>

        {/* Settings */}
        <div style={{ background: WHITE, borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
          {[["🔔","Notifications",""],["🌙","Dark Mode",""],["🌐","Language","Hindi"],["🔒","Change Password",""],["❓","Help & Support",""]].map(([icon, label, value], i, arr) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 18px", borderBottom: i < arr.length - 1 ? "1px solid #f5f5f5" : "none", cursor: "pointer" }}>
              <span style={{ fontSize: 20 }}>{icon}</span>
              <div style={{ flex: 1, fontWeight: 600, color: "#333", fontSize: 14 }}>{label}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#999", fontSize: 13 }}>{value}<span>›</span></div>
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 18px", cursor: "pointer" }} onClick={() => go("login")}>
            <span style={{ fontSize: 20 }}>🚪</span>
            <div style={{ flex: 1, fontWeight: 600, color: RED, fontSize: 14 }}>Logout</div>
            <span style={{ color: "#999" }}>›</span>
          </div>
        </div>
        <div style={{ height: 16 }} />
      </div>
    </Shell>
  );

  return null;
}
