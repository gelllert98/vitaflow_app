import { useState, useEffect, useRef } from "react";

const NAV_LINKS = [
  { label: "Szolgáltatások", href: "#services" },
  { label: "Összetevők", href: "#ingredients" },
  { label: "BLS Képzés", href: "#bls-training" },
  { label: "Árak", href: "#prices" },
  { label: "Miért mi?", href: "#why" },
  { label: "Kinek?", href: "#audience" },
  { label: "Kapcsolat", href: "#contact" },
];

const SERVICES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: "Otthonápolás",
    sub: "Biztonság",
    desc: "Professzionális egészségügyi ellátás otthonod kényelméből, szakképzett ápolók közreműködésével.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
    title: "Szakápolási feladatok",
    sub: "Szakértelem",
    desc: "Magas szintű szakápolási ellátás, diagnosztika és kezelés tapasztalt szakemberek által.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0016.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 002 8.5c0 2.3 1.5 4.05 3 5.5l7 7 7-7z"/>
      </svg>
    ),
    title: "Prémium infúziós szolgáltatások",
    sub: "Regeneráció",
    desc: "Gondosan összeállított vitamin- és ásványianyag-tartalmú infúziós kezelések, egészségügyi szakemberek közreműködésével, egyéni állapotfelmérést követően.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 8v4l3 3"/>
      </svg>
    ),
    title: "Sportolók támogatása",
    sub: "Teljesítmény",
    desc: "Célzott infúziós protokollok versenysportolóknak és aktív emberekneka csúcsteljesítmény eléréséhez.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
        <polyline points="17 6 23 6 23 12"/>
      </svg>
    ),
    title: "Regeneráció és fejlődés",
    sub: "Folyamatosság",
    desc: "Rendszeres kezelési programok a szervezet folyamatos megújulásáért és hosszú távú egészségéért.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/>
        <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>
      </svg>
    ),
    title: "BLS és elsősegélynyújtó képzés",
    sub: "Tudás",
    desc: "Alapszintű életmentési oktatás (BLS) és egészségügyi ismeretek terjesztése közösségi szinten.",
  },
];

const INGREDIENTS = [
  { name: "C-VITAMIN", symbol: "C", desc: "Hozzájárul az immunrendszer normál működéséhez, a sejtek oxidatív stresszel szembeni védelméhez, valamint a fáradtság csökkentéséhez.", color: "from-orange-500/20 to-cyan-500/10" },
  { name: "B-KOMPLEX", symbol: "B+", desc: "Támogatják az idegrendszer normál működését, az energiatermelő anyagcsere-folyamatokat, valamint hozzájárulnak a fáradtság és kifáradás csökkentéséhez.", color: "from-yellow-500/20 to-cyan-500/10" },
  { name: "MAGNÉZIUM", symbol: "Mg", desc: "Szerepet játszik az idegrendszer és az izmok normál működésében, valamint hozzájárul a fáradtság csökkentéséhez.", color: "from-cyan-500/20 to-blue-500/10" },
  { name: "CINK", symbol: "Zn", desc: "Esszenciális nyomelem, amely hozzájárul az immunrendszer normál működéséhez és a sebgyógyuláshoz.", color: "from-blue-500/20 to-cyan-400/10" },
  { name: "SZELÉN", symbol: "Se", desc: "Hozzájárul az immunrendszer és a pajzsmirigy normál működéséhez, valamint a sejtek oxidatív stresszel szembeni védelméhez.", color: "from-violet-500/20 to-cyan-500/10" },
  { name: "GLUTATION", symbol: "GSH", desc: "A szervezetben természetesen jelenlévő antioxidáns, amely részt vesz a sejtek oxidatív stresszel szembeni védelmében.", color: "from-emerald-500/20 to-cyan-500/10" },
  { name: "KALCIUM", symbol: "Ca", desc: "Hozzájárul a normál csontozat és fogazat fenntartásához, valamint az izmok és az idegrendszer normál működéséhez.", color: "from-slate-400/20 to-cyan-500/10" },
];

const CARE_PRICES = [
  { time: "Napi 2 órás felügyelet", price: "14 000 Ft-tól" },
  { time: "4 órás felügyelet", price: "16 000 Ft-tól" },
  { time: "6 órás felügyelet", price: "22 000 Ft-tól" },
  { time: "8 órás felügyelet", price: "30 000 Ft-tól" },
  { time: "12 órás felügyelet", price: "40 000 Ft-tól" },
];

const HOME_NURSING_SERVICES = [
  {
    title: "Katéter behelyezése vagy cseréje (hozott katéterrel)",
    price: "18 000 Ft",
    desc: "Hólyagkatéter szakszerű, steril cseréje és behelyezése a szövődmények és fertőzések maximális megelőzésével."
  },
  {
    title: "Infúziós terápia és menedzsment",
    price: "18 000 Ft",
    desc: "Kezelőorvos által elrendelt infúziós kúrák szakszerű bekötése és felügyelete, a beteg állapotának és életfunkcióinak (vérnyomás, pulzus) folyamatos monitorozása mellett.",
    popular: true
  },
  {
    title: "Injekció beadása",
    price: "15 000 Ft",
    desc: "Orvosi előírásra subcutan (bőr alá) vagy intramuscularis (izomba) adandó injekciók precíz beadása."
  },
  {
    title: "Komplex sebkezelés és szakszerű kötözés",
    price: "18 000 Ft",
    desc: "Nehezen gyógyuló, krónikus sebek (pl. lábszárfekély, diabéteszes láb szövődményei) vagy műtéti sebek professzionális tisztítása, fertőtlenítése és modern kötszerekkel történő ellátása."
  },
  {
    title: "Sztómagondozás",
    price: "14 000 Ft-tól",
    desc: "Sztómával élő betegek szakszerű ellátása, zsákcsere, bőrápolás és tanácsadás."
  }
];

const PRICE_NOTES = [
  "A pontos díj az ellátás összetettségétől, időtartamától és az egyéni szükségletektől függ.",
  "Budapest teljes területén vállalunk ellátást, egyes kerületek esetén külön kiszállási díj merülhet fel.",
  "A szükséges speciális eszközöket és anyagokat (pl. kötszerek, katéterek, infúziós szerelékek) a beteg vagy hozzátartozó biztosítja.",
  "Amennyiben az eszközöket a VitaFlow Plus biztosítja, azok költsége a szolgáltatási díjon felül, előzetes egyeztetés alapján kerül felszámításra.",
  "Az első telefonos konzultáció és igényfelmérés teljesen díjmentes.",
  "Rendszeres ellátás vagy hosszabb távú együttműködés esetén egyedi kedvezményt biztosítunk.",
];

const BENEFITS = [
  "Gyors és hatékony felszívódás",
  "100%-os biohasznosulás intravénás alkalmazás esetén",
  "Személyre szabott támogatás",
  "A szervezet tápanyagellátásának kiegészítése",
  "A regenerációs folyamatok támogatása",
  "A vitalitás és az általános jóllét támogatása",
];

const AUDIENCE = [
  { icon: "🏃", text: "Aktív életmódot folytatóknak" },
  { icon: "😴", text: "Krónikus fáradtságban szenvedőknek" },
  { icon: "🛡", text: "Legyengült immunrendszer esetén" },
  { icon: "🧠", text: "Stresszes, kimerítő időszakokban" },
  { icon: "💚", text: "Általános egészségmegőrzésre" },
];

const BLS_TOPICS = [
  "Az életjelenségek felismerése és a segítséghívás szabályai",
  "Alapszintű újraélesztés (BLS) és AED használata",
  "Légúti idegentest okozta fulladás ellátása felnőtt- és gyermekkorban",
  "Vérzések felismerése, vérzéscsillapítás és alapvető sebellátás",
  "Törések, ficamok és rándulások elsődleges ellátása",
  "Teendők közúti balesetek helyszínén",
  "A sokkos állapot felismerése és ellátásának alapjai",
  "Égési sérülések és mérgezések elsősegélye",
  "Mellkasi fájdalom, stroke és görcsroham felismerése",
  "Gyakorlati készségfejlesztés szituációs feladatokon keresztül"
];

const BLS_AUDIENCE = [
  "Magánszemélyeknek",
  "Gépjárművezetőknek és jogosítványszerzőknek",
  "Szülőknek",
  "Pedagógusoknak",
  "Gyermekekkel foglalkozó szakembereknek",
  "Cégek és intézmények munkatársainak",
  "Mindenkinek, aki szeretne felkészülten reagálni vészhelyzetben"
];

function IVDropletLogo() {
  return (
    <div className="relative w-12 h-12 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-slate-400 p-[2px]">
        <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-8 h-8">
            <defs>
              <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee"/>
                <stop offset="100%" stopColor="#a8b5c8"/>
              </linearGradient>
              <linearGradient id="fluidGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6"/>
                <stop offset="100%" stopColor="#22d3ee"/>
              </linearGradient>
            </defs>
            <path d="M50 12 C22 42 22 78 50 88 C78 78 78 42 50 12 Z" fill="none" stroke="url(#logoGrad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M28 54 C35 54 46 72 49 87" fill="none" stroke="url(#logoGrad)" strokeWidth="4" strokeLinecap="round"/>
            <g transform="translate(52, 33)">
              <rect x="0" y="0" width="14" height="24" rx="3" fill="none" stroke="url(#logoGrad)" strokeWidth="3" />
              <path d="M1 14 C4 12 10 16 13 14 L13 22.5 C10 22.5 4 22.5 1 22.5 Z" fill="url(#fluidGrad)" />
              <line x1="7" y1="24" x2="7" y2="28" stroke="url(#logoGrad)" strokeWidth="2" />
              <path d="M7 28 C7 40 -4 52 -1.5 54.5" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round"/>
            </g>
          </svg>
        </div>
      </div>
      <div className="absolute inset-0 rounded-full blur-md bg-cyan-500/20 -z-10"/>
    </div>
  );
}

function GlowDivider() {
  return (
    <div className="flex items-center gap-4 my-2">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"/>
      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"/>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"/>
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#020817] text-white font-sans overflow-x-hidden" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Nunito:wght@300;400;600;700&display=swap');
        .font-display { font-family: 'Rajdhani', sans-serif; }
        .font-body { font-family: 'Nunito', sans-serif; }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 15px rgba(6,182,212,0.4), 0 0 30px rgba(6,182,212,0.2); }
          50% { box-shadow: 0 0 25px rgba(6,182,212,0.7), 0 0 50px rgba(6,182,212,0.35); }
        }
        @keyframes scan-line {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .glow-btn { animation: pulse-glow 2.5s ease-in-out infinite; }
        .fade-up { animation: fade-up 0.7s ease-out forwards; }
        .fade-up-d1 { animation: fade-up 0.7s 0.1s ease-out forwards; opacity:0; }
        .fade-up-d2 { animation: fade-up 0.7s 0.2s ease-out forwards; opacity:0; }
        .fade-up-d3 { animation: fade-up 0.7s 0.35s ease-out forwards; opacity:0; }
        .fade-up-d4 { animation: fade-up 0.7s 0.5s ease-out forwards; opacity:0; }
        .shimmer-text {
          background: linear-gradient(90deg, #e2e8f0 0%, #22d3ee 40%, #e2e8f0 60%, #22d3ee 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 4s linear infinite;
        }
        .card-hover { transition: all 0.3s ease; }
        .card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 0 25px rgba(6,182,212,0.3), 0 0 60px rgba(6,182,212,0.1);
        }
        .grid-bg {
          background-image: linear-gradient(rgba(6,182,212,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6,182,212,0.05) 1px, transparent 1px);
          background-size: 50px 50px;
        }
        .ingredient-card:hover .ingredient-symbol {
          text-shadow: 0 0 20px rgba(6,182,212,0.9);
          color: #22d3ee;
        }
        .nav-link { position: relative; }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #22d3ee, transparent);
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }
        .nav-link:hover::after { transform: scaleX(1); }
      `}</style>

      {/* Scan line overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden opacity-[0.015]">
        <div className="w-full h-32 bg-gradient-to-b from-transparent via-cyan-400 to-transparent" style={{ animation: "scan-line 8s linear infinite" }}/>
      </div>

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? "bg-slate-950/90 backdrop-blur-xl border-b border-cyan-500/10" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <IVDropletLogo />
            <div>
              <div className="font-display font-bold text-lg tracking-wider text-white leading-none">VitaFlow Plus</div>
              <div className="text-[10px] text-cyan-400/80 tracking-[0.2em] uppercase">Premium Healthcare</div>
            </div>
          </div>
          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map(l => (
              <a key={l.label} href={l.href} className="nav-link text-sm text-slate-300 hover:text-cyan-400 transition-colors font-body tracking-wide">{l.label}</a>
            ))}
            <div className="flex flex-col text-right px-5 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/50 text-cyan-300 text-xs font-semibold font-body">
              <a href="tel:+36307587625" className="hover:text-cyan-400 transition-colors">Időpontfoglalás: +36 30 758 7625</a>
              <a href="mailto:vitaflowplus@gmail.com" className="text-slate-400 hover:text-cyan-400 transition-colors text-[11px] mt-0.5">vitaflowplus@gmail.com</a>
            </div>
          </div>
          {/* Mobile hamburger */}
          <button className="md:hidden text-cyan-400" onClick={() => setMenuOpen(!menuOpen)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
              {menuOpen ? <path d="M6 18L18 6M6 6l12 12"/> : <path d="M3 12h18M3 6h18M3 18h18"/>}
            </svg>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-slate-950/95 backdrop-blur-xl border-t border-cyan-500/10 px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map(l => (
              <a key={l.label} href={l.href} className="text-slate-300 hover:text-cyan-400 transition-colors font-body" onClick={() => setMenuOpen(false)}>{l.label}</a>
            ))}
            <div className="flex flex-col text-center border border-cyan-500/30 py-2 rounded-xl bg-cyan-500/5 font-bold font-body text-sm">
              <a href="tel:+36307587625" className="text-cyan-400 hover:text-cyan-300 transition-colors">Időpontfoglalás: +36 30 758 7625</a>
              <a href="mailto:vitaflowplus@gmail.com" className="text-slate-400 hover:text-cyan-300 transition-colors text-xs mt-1">vitaflowplus@gmail.com</a>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-cyan-500/5 blur-3xl"/>
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-blue-600/5 blur-3xl"/>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-28 pb-20">
          <div className="fade-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/8 mb-6 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"/>
            <span className="text-xs text-cyan-300 tracking-[0.25em] uppercase font-body font-semibold">Biztonság és segítségnyújtás</span>
          </div>

          <h1 className="fade-up-d1 font-display font-bold text-3xl md:text-5xl lg:text-6xl leading-[1.15] mb-6">
            <span className="shimmer-text">Üdvözöljük a VitaFlow Plus világában!</span>
          </h1>

          <p className="fade-up-d2 max-w-3xl mx-auto text-slate-300 text-base md:text-lg leading-relaxed mb-8 font-body">
            A VitaFlow Plus mögött több mint egy évtizedes sürgősségi és mentőellátásban szerzett tapasztalat áll. Hiszünk abban, hogy a magas színvonalú gondoskodás, a biztonság és az odafigyelés nem érhet véget a kórház falain kívül. Küldetésünk, hogy professzionális, diszkrét és kényelmes otthoni szolgáltatást nyújtsunk azok számára, akik értékelik a szakértelmet és a személyre szabott törődést.
          </p>

          <div className="fade-up-d4 flex flex-col items-center justify-center gap-4">
            <div className="glow-btn flex flex-col items-center px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold tracking-wide font-display uppercase">
              <a href="tel:+36307587625" className="text-base md:text-lg hover:text-cyan-200 transition-colors">Időpontfoglalás: +36 30 758 7625</a>
              <a href="mailto:vitaflowplus@gmail.com" className="text-xs md:text-sm text-cyan-100 hover:text-white transition-colors lowercase normal-case mt-0.5">vitaflowplus@gmail.com</a>
            </div>
            <div className="flex items-center gap-2 px-6 py-4 rounded-full border border-slate-600/50 bg-slate-800/40 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>
              <span className="text-slate-300 font-body text-sm font-semibold tracking-wide">Forduljon hozzánk bizalommal</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/30 to-transparent"/>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-cyan-400 text-xs tracking-[0.3em] uppercase font-body mb-3">Amit kínálunk</p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-4">Főbb Szolgáltatásaink</h2>
            <GlowDivider />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => (
              <div key={i} className="card-hover group bg-slate-900/60 backdrop-blur-md border border-slate-700/40 hover:border-cyan-500/40 rounded-2xl p-7 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-transparent to-blue-600/0 group-hover:from-cyan-500/5 group-hover:to-blue-600/5 transition-all duration-500"/>
                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-5 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/40 transition-all group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                    {s.icon}
                  </div>
                  <div className="text-[10px] text-cyan-500 tracking-[0.25em] uppercase font-body mb-1">{s.sub}</div>
                  <h3 className="font-display font-bold text-xl text-white mb-3">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed font-body">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INGREDIENTS */}
      <section id="ingredients" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-cyan-400 text-xs tracking-[0.3em] uppercase font-body mb-3">Formuláció</p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-4">Aktív összetevők és előnyeik</h2>
            <GlowDivider />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {INGREDIENTS.map((ing, i) => (
              <div key={i} className={`ingredient-card card-hover group relative bg-gradient-to-br ${ing.color} backdrop-blur-md border border-slate-700/40 hover:border-cyan-500/40 rounded-2xl p-6 overflow-hidden`}>
                <div className="absolute top-4 right-4 ingredient-symbol font-display font-bold text-3xl text-slate-600 transition-all duration-300 group-hover:text-cyan-400 select-none">
                  {ing.symbol}
                </div>
                <div className="relative">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-cyan-500 to-transparent mb-4 group-hover:w-14 transition-all duration-300"/>
                  <h3 className="font-display font-bold text-lg text-white mb-3 tracking-wide">{ing.name}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed font-body">{ing.desc}</p>
                </div>
              </div>
            ))}
            
            <div className="card-hover group col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-1 bg-gradient-to-br from-cyan-500/20 to-blue-600/15 border border-cyan-500/30 rounded-2xl p-6 flex flex-col justify-center items-center text-center relative overflow-hidden">
              <div className="text-4xl mb-3">🧪</div>
              <p className="font-display font-bold text-lg text-cyan-300 mb-2">VitaFlow Plus</p>
              <p className="text-slate-300 text-xs font-body mb-3 leading-relaxed">A VitaFlow Plus szolgáltatásai a közérzet támogatását és a szervezet tápanyagellátásának kiegészítését szolgálják, a mindennapi terheléshez igazodva.</p>
              <p className="text-slate-500 text-[10px] font-body italic border-t border-slate-800 pt-2">A vitamininfúziós kezelések nem helyettesítik az orvosi vizsgálatot és kezelést.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BLS & FIRST AID TRAINING */}
      <section id="bls-training" className="py-24 relative overflow-hidden border-t border-b border-slate-900 bg-slate-950/40">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <p className="text-cyan-400 text-xs tracking-[0.3em] uppercase font-body mb-3">Életmentő Kompetenciák</p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-4">BLS és elsősegélynyújtó képzés</h2>
            <p className="max-w-2xl mx-auto text-cyan-300 font-display text-lg font-semibold mt-2">Tudja, hogyan segítene egy váratlan vészhelyzetben?</p>
            <GlowDivider />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
            <div className="space-y-6 text-slate-300 font-body text-base leading-relaxed">
              <p>Egy közúti baleset, munkahelyi rosszullét vagy akár egy otthoni baleset bárkivel megtörténhet. Az első percekben nyújtott segítség sok esetben döntő jelentőségű lehet.</p>
              <p>Képzésünk célja, hogy a résztvevők magabiztos, gyakorlatias tudást szerezzenek az alapvető életmentő beavatkozásokról és az elsősegélynyújtás legfontosabb lépéseiről.</p>
              <p>Oktatóink több éves sürgősségi és prehospitális tapasztalattal rendelkező szakemberek, akik valós helyzeteken keresztül adják át a mindennapokban is alkalmazható ismereteket.</p>
              <p>A tanfolyam során biztonságos, támogató környezetben sajátíthatja el azokat a készségeket, amelyek segítségével hatékonyan és higgadtan tud cselekedni baj esetén.</p>
              <div className="p-4 rounded-xl border border-cyan-500/20 bg-cyan-500/5 italic text-center font-display text-lg text-white font-medium">
                "Az elsősegélynyújtás nem csupán tudás – olyan készség, amely egy napon akár életet is menthet."
              </div>
            </div>

            <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl p-6 md:p-8">
              <h3 className="font-display font-bold text-xl text-white mb-4 flex items-center gap-2">
                <span className="text-cyan-400">📋</span> A képzés fő témakörei
              </h3>
              <ul className="space-y-2.5">
                {BLS_TOPICS.map((topic, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-slate-300 font-body">
                    <span className="text-cyan-500 mt-0.5">✔</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-8 text-center mb-12">
            <h3 className="font-display font-bold text-xl text-white mb-6">Kinek ajánljuk?</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {BLS_AUDIENCE.map((item, idx) => (
                <span key={idx} className="px-4 py-2 rounded-full border border-slate-700 bg-slate-800/50 text-sm text-slate-300 font-body">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <a href="tel:+36307587625" className="glow-btn inline-block px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold tracking-wide font-display uppercase text-base md:text-lg">
              Tanuljon életet menteni – BLS és elsősegélynyújtó tanfolyam
            </a>
          </div>
        </div>
      </section>

      {/* PRICES */}
      <section id="prices" className="py-24 relative grid-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/40 to-transparent"/>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <p className="text-cyan-400 text-xs tracking-[0.3em] uppercase font-body mb-3">Transzparencia</p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-4">Gondozási és Szakápolási Áraink</h2>
            <p className="max-w-2xl mx-auto text-slate-400 font-body text-sm md:text-base mt-2">
              Árainkat úgy alakítottuk ki, hogy a fővárosi családok számára megfizethető, ugyanakkor magas szakmai színvonalat és biztonságos, empatikus ellátást képviseljenek az otthon kényelmében.
            </p>
            <GlowDivider />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            {/* Időalapú gondozás */}
            <div className="lg:col-span-5 bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-block px-3 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-wider uppercase font-display mb-4">
                  Időalapú ellátás
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-2">Otthoni Felügyelet és Gondozás</h3>
                <p className="text-slate-400 text-xs font-body mb-6 leading-relaxed">
                  Folyamatos felügyelet, gyógyszerelés támogatása, testi higiéné biztosítása, étkeztetésben való segítségnyújtás, mobilizálás és mentális támogatás.
                </p>
                <div className="space-y-3">
                  {CARE_PRICES.map((c, i) => (
                    <div key={i} className="flex justify-between items-center p-3 rounded-xl bg-slate-950/40 border border-slate-800/60 hover:border-slate-700/50 transition-colors">
                      <span className="font-body text-sm text-slate-300">{c.time}</span>
                      <span className="font-display font-bold text-cyan-400">{c.price}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8 border-t border-slate-800/60 pt-4 text-center font-body flex flex-col gap-0.5">
                <a href="tel:+36307587625" className="text-xs text-slate-400 hover:text-cyan-400 transition-colors">Időpont egyeztetés: +36 30 758 7625</a>
                <a href="mailto:vitaflowplus@gmail.com" className="text-[11px] text-slate-500 hover:text-cyan-400 transition-colors font-semibold">vitaflowplus@gmail.com</a>
              </div>
            </div>

            {/* Otthoni Szakápolási Szolgáltatások */}
            <div className="lg:col-span-7 bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 md:p-8">
              <div className="inline-block px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold tracking-wider uppercase font-display mb-4">
                Otthoni Szakápolási Szolgáltatások
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-2">Professzionális ellátás a megszokott, megnyugtató otthoni környezetben.</h3>
              <p className="text-slate-400 text-xs font-body mb-6 leading-relaxed">
                Szakápolási feladatainkat szigorú sterilitási és higiéniai szabályok betartásával végezzük, így megkíméljük a beteget a megterhelő utazástól és a kórházi sorban állástól.
              </p>
              
              <div className="space-y-4">
                {HOME_NURSING_SERVICES.map((s, i) => (
                  <div key={i} className={`p-4 rounded-xl bg-slate-950/40 border transition-all ${s.popular ? 'border-cyan-500/40 bg-gradient-to-r from-slate-950/40 via-cyan-950/10 to-slate-950/40 shadow-[0_0_15px_rgba(6,182,212,0.05)]' : 'border-slate-800/60'}`}>
                    <div className="flex justify-between items-start gap-4 mb-1.5">
                      <h4 className="font-display font-bold text-base text-white tracking-wide">{s.title}</h4>
                      <span className="font-display font-bold text-cyan-400 whitespace-nowrap bg-cyan-500/5 px-2.5 py-1 rounded-md border border-cyan-500/10 text-sm">{s.price}</span>
                    </div>
                    <p className="text-slate-400 text-xs font-body leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 p-3 rounded-xl border border-amber-500/20 bg-amber-500/5 text-slate-400 text-[11px] font-body leading-relaxed italic">
                <strong className="text-amber-400 not-italic block mb-0.5">⚠️ Fontos tájékoztató:</strong>
                A szolgáltatás nem helyettesíti az orvosi vizsgálatot, diagnózist vagy kezelést. A kezelést minden esetben állapotfelmérés előzi meg, és a szolgáltató fenntartja a jogot a kezelés megtagadására ellenjavallat fennállása esetén.
              </div>
            </div>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 md:p-8">
            <h3 className="font-display font-bold text-lg text-white mb-4 flex items-center gap-2">
              <span className="text-cyan-400">💡</span> Fontos tudnivalók és feltételek
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PRICE_NOTES.map((note, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="text-cyan-500 text-xs mt-1">▪</span>
                  <p className="text-slate-400 font-body text-xs leading-relaxed">{note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="why" className="py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-cyan-400 text-xs tracking-[0.3em] uppercase font-body mb-3">Értékajánlat</p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-4">Miért a VitaFlow Plus?</h2>
            <GlowDivider />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {BENEFITS.map((b, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm">
                <div className="w-8 h-8 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold text-sm">
                  {i + 1}
                </div>
                <span className="font-body text-sm text-slate-200 font-medium">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AUDIENCE */}
      <section id="audience" className="py-24 relative bg-slate-950/20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-cyan-400 text-xs tracking-[0.3em] uppercase font-body mb-3">Célcsoport</p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-4">Kinek ajánljuk a szolgáltatásainkat?</h2>
            <GlowDivider />
          </div>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {AUDIENCE.map((a, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3 rounded-full bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/30 transition-all">
                <span className="text-xl">{a.icon}</span>
                <span className="font-body text-sm text-slate-300 font-semibold">{a.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <section id="contact" className="pt-24 pb-12 relative border-t border-slate-900 grid-bg">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="mb-12">
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-4">Kapcsolat és Konzultáció</h2>
            <p className="text-slate-400 font-body text-sm max-w-xl mx-auto">Keressen minket bizalommal, az első telefonos igényfelmérés és konzultáció teljesen ingyenes!</p>
            <GlowDivider />
          </div>

          <div className="max-w-xl mx-auto mb-16">
            <div className="glow-btn flex flex-col items-center px-8 py-5 rounded-3xl bg-gradient-to-r from-slate-900 via-cyan-950/20 to-slate-900 border border-cyan-500/40">
              <div className="text-xs text-cyan-400 font-body tracking-widest uppercase mb-2 font-bold">Telefonos egyeztetés</div>
              <a href="tel:+36307587625" className="font-display font-bold text-2xl md:text-3xl text-white hover:text-cyan-300 transition-colors tracking-wide">+36 30 758 7625</a>
              <a href="tel:+36306163205" className="font-display font-bold text-2xl md:text-3xl text-white hover:text-cyan-300 transition-colors tracking-wide">+36 30 616 3205</a>
              <div className="w-12 h-px bg-cyan-500/20 my-3"/>
              <div className="text-xs text-slate-500 font-body mb-1">E-mail megkeresés</div>
              <a href="mailto:vitaflowplus@gmail.com" className="font-body text-sm text-cyan-200 hover:text-white transition-colors lowercase tracking-wide">vitaflowplus@gmail.com</a>
            </div>
          </div>

          {/* Social links */}
          <div className="flex items-center justify-center gap-6 mb-10">
            <span className="text-slate-500 text-sm font-body">Kövess minket:</span>
            <a href="https://www.facebook.com/vitaflowplus" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-800/60 border border-slate-700/50 hover:border-cyan-500/50 text-slate-400 hover:text-cyan-400 transition-all text-sm font-body">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
              </svg>
              <span>@vitaflowplus</span>
            </a>
          </div>

          <div className="border-t border-slate-800/60 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-body">
            <div>&copy; {new Date().getFullYear()} VitaFlow Plus. Minden jog fenntartva.</div>
            <div className="flex gap-4">
              <span className="hover:text-slate-400 cursor-pointer">Adatkezelési tájékoztató</span>
              <span className="hover:text-slate-400 cursor-pointer">ÁSZF</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
