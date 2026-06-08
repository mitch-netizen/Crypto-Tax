import { useState } from "react";

const C = {
  gold: "#D8C38A", teal: "#00B4A1", blue: "#0097E0",
  white: "#fff", dim: "rgba(255,255,255,0.35)", faint: "rgba(255,255,255,0.08)",
  bg: "#0B0F14", card: "rgba(255,255,255,0.04)", border: "rgba(255,255,255,0.08)"
};

const PHASES = [
  {
    id: "prep", label: "Prep", color: C.white,
    steps: [
      { id: "p1", title: "Install Good Lock", detail: "Galaxy Store → search Good Lock → install. Inside Good Lock, find Home Up module → install." },
      { id: "p2", title: "Configure Home Up", detail: "Open Home Up → Layout → Inner display: 4 columns × 6 rows. Cover screen: 4 × 5. Turn off icon labels for a cleaner look." },
      { id: "p3", title: "Learn the folder gesture", detail: "Long press any app → drag it onto another app → folder is created. Tap the folder name to rename. This is the main action throughout." },
    ]
  },
  {
    id: "cover", label: "Cover Screen", color: C.white,
    steps: [
      { id: "c1", title: "Cover screen — pinned apps", detail: "Long press cover screen → Edit → place these apps directly. No folders on the cover — keep it flat and instant.",
        apps: ["Phone", "Messages", "Camera", "Spotify", "Chrome", "CommBank"] }
    ]
  },
  {
    id: "census", label: "Census", color: C.gold, note: "Page 1 · 3 folders",
    steps: [
      { id: "n0", title: "Create Page 1 — Census", detail: "Pinch inward on inner screen to enter edit mode → tap + on the far right to add a new page." },
      { id: "n1", title: "Folder: Field Work", color: C.gold,
        apps: ["Maps", "Waze", "Voice Recorder", "Live Transcribe", "My Files", "Drive", "Australian Bureau of Statistics"] },
      { id: "n2", title: "Folder: Admin & Docs", color: C.gold,
        apps: ["Outlook", "Teams", "Word", "Excel", "Sheets", "Tasks", "Meet", "SharePoint"] },
      { id: "n3", title: "Folder: Support Services", color: C.gold,
        apps: ["Workforce Australia", "Centrelink", "myGov", "ATO", "Medicare"] },
    ]
  },
  {
    id: "mw1", label: "Mediawise — Business", color: C.teal, note: "Page 2 · 3 folders",
    steps: [
      { id: "m0", title: "Create Page 2 — Mediawise Business", detail: "Add another page. Business Ops." },
      { id: "m1", title: "Folder: Finance & Billing", color: C.teal,
        apps: ["Xero", "Stripe", "Square Point of Sale", "PayPal Business", "Thriday", "Findex", "SAP Concur", "Wagepay"] },
      { id: "m2", title: "Folder: CRM & Growth", color: C.teal,
        apps: ["HubSpot", "Apollo.io", "Google Ads", "Business Suite", "LinkedIn", "Canva", "Mnk.ads", "Mailchimp", "Microsoft Clarity"] },
      { id: "m3", title: "Folder: Comms", color: C.teal,
        apps: ["Outlook", "Gmail", "Teams", "Chat", "Meet", "WhatsApp Business", "Webex", "Webex Meet"] },
    ]
  },
  {
    id: "mw2", label: "Mediawise — Tools", color: C.teal, note: "Page 3 · 3 folders",
    steps: [
      { id: "mw0", title: "Create Page 3 — Mediawise Tools", detail: "Add another page." },
      { id: "mw1b", title: "Folder: Microsoft Suite", color: C.teal,
        apps: ["Word", "Excel", "PowerPoint", "Sheets", "OneDrive", "Microsoft 365 Admin", "PowerApps", "Power Automate", "Windows App", "SharePoint", "M365 Copilot"] },
      { id: "mw2b", title: "Folder: Projects & Notes", color: C.teal,
        apps: ["Notion", "Notion Calendar", "Tasks", "Figma", "Rev", "Microsoft Designer", "Newton"] },
      { id: "mw3b", title: "Folder: Dev & Build", color: C.teal,
        apps: ["GitHub", "AWS Console", "TOPSIDE", "Company Portal", "EAS", "Sentry", "F-Droid"] },
    ]
  },
  {
    id: "p_money", label: "Personal — Money", color: C.blue, note: "Page 4 · 3 folders",
    steps: [
      { id: "pm0", title: "Create Page 4 — Money", detail: "Add another page." },
      { id: "pm1", title: "Folder: Banking", color: C.blue,
        apps: ["CommBank", "ANZ", "ANZ Plus", "NAB", "Westpac", "ING Banking", "Bendigo Bank", "ubank", "Up", "AMP Bank GO", "ClearScore"] },
      { id: "pm2", title: "Folder: Pay & Owe", color: C.blue,
        apps: ["PayPal", "Afterpay", "Klarna", "Zip", "Revolut", "Wise", "Toss", "My Osko", "RentPay", "Latitude", "Laybuy", "Beforepay", "Wagepay", "Wasted", "Who Owes Me"] },
      { id: "pm3", title: "Folder: Investing & Crypto", color: C.blue,
        apps: ["Raiz", "Spaceship", "Binance", "CoinSpot", "Coinbase", "Trust Wallet", "Cake Wallet", "MoonPay"] },
    ]
  },
  {
    id: "p_ent", label: "Personal — Entertainment", color: C.blue, note: "Page 5 · 4 folders",
    steps: [
      { id: "pe0", title: "Create Page 5 — Entertainment", detail: "Add another page." },
      { id: "pe1", title: "Folder: Streaming & TV", color: C.blue,
        apps: ["Netflix", "YouTube", "YouTube Music", "Spotify", "Apple Music", "Google TV", "Free TV", "TV Cast (Chromecast)"] },
      { id: "pe2", title: "Folder: Sports & Betting", color: C.blue,
        apps: ["NRL", "Sportsbet", "TAB", "Yaralla"] },
      { id: "pe3", title: "Folder: Music", color: C.blue,
        apps: ["Shazam", "SplitMusic Player", "Amazon Music", "UE | BOOM"] },
      { id: "pe4", title: "Folder: Events", color: C.blue,
        apps: ["Stage And Screen", "Scanner Radio"] },
    ]
  },
  {
    id: "p_soc", label: "Personal — Social", color: C.blue, note: "Page 6 · 4 folders",
    steps: [
      { id: "ps0", title: "Create Page 6 — Social", detail: "Add another page." },
      { id: "ps1", title: "Folder: Social Media", color: C.blue,
        apps: ["Facebook", "Instagram", "X", "Reddit", "Discord", "Telegram"] },
      { id: "ps2", title: "Folder: Messaging", color: C.blue,
        apps: ["Messenger", "WhatsApp", "Messages"] },
      { id: "ps3", title: "Folder: Dating", color: C.blue,
        apps: ["Tinder", "Grindr"] },
      { id: "ps4", title: "Folder: Career & Network", color: C.blue,
        apps: ["LinkedIn", "SEEK Pass", "MyPerfectResume"] },
    ]
  },
  {
    id: "p_life", label: "Personal — Lifestyle", color: C.blue, note: "Page 7 · 4 folders",
    steps: [
      { id: "pl0", title: "Create Page 7 — Lifestyle", detail: "Add another page." },
      { id: "pl1", title: "Folder: Food & Dining", color: C.blue,
        apps: ["Domino's", "DoorDash", "Uber Eats", "KFC", "Hungry Jack's", "Burger Urge", "Gua Coffee", "Dan Murphy's", "Woolworths"] },
      { id: "pl2", title: "Folder: Travel", color: C.blue,
        apps: ["Booking.com", "Wotif", "Airbnb", "Uber", "SmartHail", "Virgin Australia", "CheapFlights", "Luxury Escapes", "Flightradar24", "MarineTraffic", "ALL Accor"] },
      { id: "pl3", title: "Folder: Auto & Fuel", color: C.blue,
        apps: ["Ampol", "BPme", "Ford", "Android Auto", "EasyPark", "CarSales", "Waze", "Maps"] },
      { id: "pl4", title: "Folder: Rewards & Shopping", color: C.blue,
        apps: ["Flybuys", "MYER one", "THE ICONIC", "City Beach", "Kogan.com", "AliExpress", "Amazon Shopping", "Temu", "Star Rewards", "OnePass", "The Pass", "Groupon", "Coupert", "Rewards"] },
    ]
  },
  {
    id: "p_tools1", label: "Personal — Tools A", color: C.blue, note: "Page 8 · 4 folders",
    steps: [
      { id: "pt0", title: "Create Page 8 — Tools A", detail: "Add another page." },
      { id: "pt1", title: "Folder: AI Tools", color: C.blue,
        apps: ["ChatGPT", "Claude", "Gemini", "M365 Copilot"] },
      { id: "pt2", title: "Folder: Security & VPN", color: C.blue,
        apps: ["Bitwarden", "Surfshark", "Proton VPN", "AdGuard DNS", "Secure Folder"] },
      { id: "pt3", title: "Folder: Smart Home", color: C.blue,
        apps: ["SmartThings", "SmartLife", "eufy", "Home Assistant", "Grid Connect", "Thermann Control", "MusicCast", "Home", "Galaxy Buds", "Galaxy Wearable", "Starlink"] },
      { id: "pt4", title: "Folder: Health", color: C.blue,
        apps: ["Health", "myGP", "Medicare", "Samsung Health"] },
    ]
  },
  {
    id: "p_tools2", label: "Personal — Tools B", color: C.blue, note: "Page 9 · 4 folders",
    steps: [
      { id: "pt5_0", title: "Create Page 9 — Tools B", detail: "Add another page." },
      { id: "pt5", title: "Folder: Utilities", color: C.blue,
        apps: ["Weather", "Translate", "Speedtest", "Remote Mouse", "Calculator", "AusPost", "Dropbox", "Tracker Detect", "Scanner Radio"] },
      { id: "pt6", title: "Folder: Core", color: C.blue,
        apps: ["Chrome", "Firefox", "Samsung Browser", "Messages", "Contacts", "Phone", "Camera", "Gallery", "Samsung Notes"] },
      { id: "pt7", title: "Folder: Government", color: C.blue,
        apps: ["myGov", "ATO", "Digital Licence", "Medicare", "Etax"] },
      { id: "pt8", title: "Folder: Games", color: C.blue,
        apps: ["1Sudoku", "1Minit"] },
    ]
  },
  {
    id: "backup", label: "Backup", color: C.white,
    steps: [
      { id: "b1", title: "Save your layout in Good Lock", detail: "Good Lock → Home Up → ⋮ menu (top right) → Backup & Restore → Backup. Name it 'Fold6-v1'. Restores everything — pages, folders, positions — after any reset or new device." },
    ]
  }
];

function FolderStep({ step, accent, done, onToggle }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ background: C.card, border: `1px solid ${done ? accent + "40" : C.border}`, borderRadius: 12, overflow: "hidden", transition: "border-color 0.2s" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", cursor: "pointer" }} onClick={() => setOpen(o => !o)}>
        <div onClick={e => { e.stopPropagation(); onToggle(); }} style={{
          width: 22, height: 22, borderRadius: 6, flexShrink: 0,
          background: done ? accent : "transparent",
          border: `2px solid ${done ? accent : "rgba(255,255,255,0.2)"}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", transition: "all 0.2s"
        }}>
          {done && <span style={{ color: "#000", fontSize: 12, fontWeight: 700 }}>✓</span>}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: done ? "rgba(255,255,255,0.35)" : "#fff", textDecoration: done ? "line-through" : "none" }}>
            {step.title}
          </div>
          {!open && (
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {step.apps.slice(0, 5).join(", ")}{step.apps.length > 5 ? ` +${step.apps.length - 5} more` : ""}
            </div>
          )}
        </div>
        <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 11, flexShrink: 0 }}>{open ? "▲" : "▼"}</span>
      </div>
      {open && (
        <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${C.border}` }}>
          <div style={{ paddingTop: 12, display: "flex", flexWrap: "wrap", gap: 6 }}>
            {step.apps.map((app, i) => (
              <span key={i} style={{ background: `${accent}15`, border: `1px solid ${accent}30`, color: accent, borderRadius: 6, padding: "3px 10px", fontSize: 12, fontWeight: 500 }}>
                {app}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function InstructionStep({ step, accent, done, onToggle }) {
  return (
    <div style={{ background: C.card, border: `1px solid ${done ? accent + "40" : C.border}`, borderRadius: 12, padding: "14px 16px", display: "flex", gap: 12, transition: "border-color 0.2s" }}>
      <div onClick={onToggle} style={{
        width: 22, height: 22, borderRadius: 6, flexShrink: 0,
        background: done ? accent : "transparent",
        border: `2px solid ${done ? accent : "rgba(255,255,255,0.2)"}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer", transition: "all 0.2s", marginTop: 1
      }}>
        {done && <span style={{ color: "#000", fontSize: 12, fontWeight: 700 }}>✓</span>}
      </div>
      <div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, marginBottom: step.detail || step.apps ? 5 : 0, color: done ? "rgba(255,255,255,0.35)" : "#fff", textDecoration: done ? "line-through" : "none" }}>
          {step.title}
        </div>
        {step.detail && <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.65 }}>{step.detail}</div>}
        {step.apps && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 10 }}>
            {step.apps.map((app, i) => (
              <span key={i} style={{ background: "rgba(255,255,255,0.07)", borderRadius: 5, padding: "3px 9px", fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{app}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SetupGuide() {
  const allStepIds = PHASES.flatMap(p => p.steps.map(s => s.id));
  const [done, setDone] = useState({});
  const [activePhase, setActivePhase] = useState(null);

  const toggle = (id) => setDone(d => ({ ...d, [id]: !d[id] }));
  const completedCount = Object.values(done).filter(Boolean).length;
  const totalCount = allStepIds.length;
  const pct = Math.round((completedCount / totalCount) * 100);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: C.bg, minHeight: "100vh", color: "#E6EDF3" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .phase-btn { cursor: pointer; border: none; text-align: left; transition: all 0.15s; border-radius: 8px; }
        .phase-btn:hover { opacity: 0.85; }
        .scroll-x { display: flex; gap: 8px; overflow-x: auto; -ms-overflow-style: none; scrollbar-width: none; padding-bottom: 2px; }
        .scroll-x::-webkit-scrollbar { display: none; }
        .dot-nav { border: none; cursor: pointer; transition: all 0.3s; border-radius: 4px; }
      `}</style>

      {/* Header */}
      <div style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.025) 0%, transparent 100%)", padding: "28px 20px 24px", borderBottom: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ fontSize: 10, letterSpacing: 3, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", fontFamily: "'Syne', sans-serif", marginBottom: 10 }}>
            Galaxy Z Fold 6 · Home Screen Setup
          </div>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 8 }}>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>Setup Guide</h1>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>9 pages · {PHASES.reduce((a, p) => a + p.steps.filter(s => s.apps).length, 0)} folders</span>
          </div>

          {/* Progress */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>{completedCount} of {totalCount} steps complete</span>
              <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: pct === 100 ? C.teal : "#fff" }}>{pct}%</span>
            </div>
            <div style={{ height: 4, background: "rgba(255,255,255,0.07)", borderRadius: 2 }}>
              <div style={{ height: "100%", width: `${pct}%`, background: `linear-gradient(90deg, ${C.teal}, ${C.blue})`, borderRadius: 2, transition: "width 0.4s ease" }} />
            </div>
          </div>

          {/* Phase pills */}
          <div className="scroll-x">
            <button className="phase-btn" onClick={() => setActivePhase(null)} style={{
              padding: "6px 12px", whiteSpace: "nowrap", fontSize: 12, fontWeight: 600,
              background: !activePhase ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${!activePhase ? "rgba(255,255,255,0.25)" : C.border}`,
              color: !activePhase ? "#fff" : "rgba(255,255,255,0.4)",
            }}>All</button>
            {PHASES.map(ph => {
              const phDone = ph.steps.filter(s => done[s.id]).length;
              const isActive = activePhase === ph.id;
              return (
                <button key={ph.id} className="phase-btn" onClick={() => setActivePhase(isActive ? null : ph.id)} style={{
                  padding: "6px 12px", whiteSpace: "nowrap", fontSize: 12, fontWeight: 600,
                  background: isActive ? `${ph.color}15` : "rgba(255,255,255,0.04)",
                  border: `1px solid ${isActive ? ph.color + "40" : C.border}`,
                  color: isActive ? ph.color : phDone === ph.steps.length ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.45)",
                }}>
                  {phDone === ph.steps.length ? "✓ " : ""}{ph.label}
                  {phDone > 0 && phDone < ph.steps.length && <span style={{ opacity: 0.45, marginLeft: 4 }}>{phDone}/{ph.steps.length}</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Steps */}
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "28px 20px 60px" }}>
        {PHASES.map(phase => {
          if (activePhase && activePhase !== phase.id) return null;
          return (
            <div key={phase.id} style={{ marginBottom: 36 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{ width: 9, height: 9, borderRadius: "50%", background: phase.color, flexShrink: 0, boxShadow: `0 0 8px ${phase.color}80` }} />
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 15, color: phase.color }}>{phase.label}</span>
                {phase.note && <span style={{ fontSize: 11, color: "rgba(255,255,255,0.22)", letterSpacing: 0.3 }}>· {phase.note}</span>}
                <div style={{ flex: 1, height: 1, background: `${phase.color}18` }} />
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", flexShrink: 0 }}>
                  {phase.steps.filter(s => done[s.id]).length}/{phase.steps.length}
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingLeft: 20 }}>
                {phase.steps.map(step => (
                  step.apps
                    ? <FolderStep key={step.id} step={step} accent={step.color || phase.color} done={!!done[step.id]} onToggle={() => toggle(step.id)} />
                    : <InstructionStep key={step.id} step={step} accent={phase.color} done={!!done[step.id]} onToggle={() => toggle(step.id)} />
                ))}
              </div>
            </div>
          );
        })}

        {pct === 100 && (
          <div style={{ textAlign: "center", padding: "32px 20px", background: `${C.teal}10`, border: `1px solid ${C.teal}30`, borderRadius: 16, marginTop: 8 }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🎉</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: C.teal, marginBottom: 8 }}>Done.</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>Layout backed up. You won't need to do this again.</div>
          </div>
        )}

        <div style={{ marginTop: 32, padding: "14px 18px", background: "rgba(255,255,255,0.02)", border: `1px solid ${C.border}`, borderRadius: 12, fontSize: 12, color: "rgba(255,255,255,0.28)", lineHeight: 1.75 }}>
          <strong style={{ color: "rgba(255,255,255,0.45)" }}>Note:</strong> A few apps from your list (SPS, OFK Business, PFAUP, Pherox, VPhoneOS) couldn't be identified — they're likely internal tools or carrier apps. Add them manually to whichever folder makes sense.
        </div>
      </div>
    </div>
  );
}
