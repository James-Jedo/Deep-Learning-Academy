import { useMemo, useState } from "react";
import Classroom from "./Classroom";
import LearningPaths from "./LearningPaths";
import Labs from "./Labs";
import CoreConcepts from "./CoreConcepts";
import VisualExamples from "./VisualExamples";
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Atom, BookOpen,
  BrainCircuit, ChartNoAxesCombined, Check, ChevronDown, CircleHelp,
  Clock3, Code2, Command, Database, FlaskConical, GraduationCap, Layers3,
  LayoutDashboard, Menu, Moon, MoreHorizontal, Network, Play, Search,
  Settings2, Sparkles, Sun, Target, X, Zap
} from "lucide-react";

type Page = "Overview" | "Learning Paths" | "Core Concepts" | "Visual Examples" | "Interactive Labs" | "Interactive Classroom" | "AI Laboratory" | "Datasets" | "Model Evaluation" | "Knowledge Assessment" | "My Learning";

const navGroups = [
  { label: "LEARN", items: [
    { name: "Overview" as Page, icon: LayoutDashboard },
    { name: "Learning Paths" as Page, icon: BookOpen },
    { name: "Core Concepts" as Page, icon: GraduationCap },
    { name: "Visual Examples" as Page, icon: Sparkles },
    { name: "Interactive Classroom" as Page, icon: Network }
  ]},
  { label: "PRACTICE", items: [
    { name: "Interactive Labs" as Page, icon: FlaskConical },
    { name: "AI Laboratory" as Page, icon: FlaskConical },
    { name: "Datasets" as Page, icon: Database },
    { name: "Model Evaluation" as Page, icon: ChartNoAxesCombined }
  ]},
  { label: "PROGRESS", items: [
    { name: "Knowledge Assessment" as Page, icon: Target },
    { name: "My Learning" as Page, icon: GraduationCap }
  ]}
];

const modules = [
  { n: "01", title: "Neural Network Fundamentals", desc: "Build an intuition for neurons, weights, biases and activation functions.", lessons: "8 lessons", level: "Beginner", progress: 62, tone: "blue", icon: BrainCircuit },
  { n: "02", title: "How Models Learn", desc: "Understand prediction, loss measurement and parameter optimization.", lessons: "10 lessons", level: "Beginner", progress: 18, tone: "violet", icon: Activity },
  { n: "03", title: "Convolutional Neural Networks", desc: "Explore convolutions, filters, feature maps and pooling.", lessons: "12 lessons", level: "Intermediate", progress: 0, tone: "teal", icon: Layers3 },
  { n: "04", title: "Transfer Learning", desc: "Learn feature extraction, classifier heads and fine-tuning.", lessons: "9 lessons", level: "Advanced", progress: 0, tone: "amber", icon: Atom }
];

const pageDescriptions: Record<Page, string> = {
  "Overview": "Your workspace for understanding and building intelligent systems.",
  "Learning Paths": "Structured journeys from first principles to advanced model development.",
  "Core Concepts": "A searchable reference for the language and mathematics of deep learning.",
  "Visual Examples": "See neural networks, transformations and learning algorithms through interactive diagrams.",
  "Interactive Labs": "Experiment with loss, optimization and backpropagation calculations.",
  "Interactive Classroom": "Explore concepts through visual explanations and hands-on simulations.",
  "AI Laboratory": "Configure experiments and work with real machine-learning models.",
  "Datasets": "Explore, prepare and organize the data used in your experiments.",
  "Model Evaluation": "Understand model performance beyond a single accuracy score.",
  "Knowledge Assessment": "Check your understanding as you progress through each learning path.",
  "My Learning": "Your learning history, saved lessons and experiment activity."
};

function App() {
  const [page, setPage] = useState<Page>("Overview");
  const [dark, setDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [selectedLearningLesson, setSelectedLearningLesson] = useState<string | undefined>(undefined);

  const visibleModules = useMemo(() => modules.filter(m =>
    (m.title + " " + m.desc).toLowerCase().includes(query.toLowerCase())
  ), [query]);

  const navigate = (next: Page) => {
    setPage(next);
    setMobileOpen(false);
  };
  const openLearningLesson = (lessonId: string) => {
    setSelectedLearningLesson(lessonId);
    navigate("Learning Paths");
  };

  return (
    <div className={`app-shell ${dark ? "theme-dark" : "theme-light"}`}>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><BrainCircuit size={22} strokeWidth={1.8} /></div>
          <div><div className="brand-name">Deep Learning</div><div className="brand-sub">ACADEMY</div></div>
          <button className="icon-btn sidebar-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18}/></button>
        </div>

        <div className="workspace-switch">
          <div className="workspace-icon"><GraduationCap size={17}/></div>
          <div className="workspace-copy"><strong>Learning workspace</strong><span>Personal environment</span></div>
          <ChevronDown size={15} className="muted-icon"/>
        </div>

        <nav className="nav">
          {navGroups.map(group => (
            <div className="nav-group" key={group.label}>
              <div className="nav-label">{group.label}</div>
              {group.items.map(item => {
                const Icon = item.icon;
                return <button key={item.name} className={`nav-item ${page === item.name ? "active" : ""}`} onClick={() => navigate(item.name)}>
                  <Icon size={18} strokeWidth={1.8}/><span>{item.name}</span>
                  {item.name === "AI Laboratory" && <span className="nav-new">NEW</span>}
                </button>;
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><Sparkles size={17}/></div>
            <strong>Learning tip</strong>
            <p>Experiment with one variable at a time. It makes cause and effect easier to understand.</p>
            <button onClick={() => navigate("Interactive Classroom")}>Explore classroom <ArrowRight size={14}/></button>
          </div>
          <button className="nav-item utility-item"><Settings2 size={18}/><span>Settings</span></button>
          <div className="profile">
            <div className="avatar">DL</div>
            <div className="profile-copy"><strong>My workspace</strong><span>Individual learner</span></div>
            <MoreHorizontal size={18} className="muted-icon"/>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-btn menu-btn" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={20}/></button>
            <div className="breadcrumb"><span>Academy</span><span className="crumb-slash">/</span><strong>{page}</strong></div>
          </div>
          <div className="topbar-actions">
            <div className="search-box"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search modules..." /><kbd>⌘ K</kbd></div>
            <button className="icon-btn theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
            <button className="avatar top-avatar" aria-label="Workspace profile">DL</button>
          </div>
        </header>

        <div className="content">
          {page === "Overview" ? (
            <>
              <section className="welcome-row">
                <div>
                  <div className="eyebrow"><span className="eyebrow-dot"/> YOUR LEARNING SPACE</div>
                  <h1>Build your understanding<br/><span>of intelligent systems.</span></h1>
                  <p className="page-subtitle">{pageDescriptions[page]}</p>
                </div>
                <div className="welcome-art" aria-hidden="true">
                  <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
                  <div className="art-core"><BrainCircuit size={46}/></div>
                  <span className="node node-a"/><span className="node node-b"/><span className="node node-c"/>
                  <span className="art-label">NEURAL SYSTEMS</span>
                </div>
              </section>

              <section className="stats-grid">
                <Stat icon={<BookOpen size={18}/>} label="Learning progress" value="24%" detail="Across all modules" trend="+6% this week" tone="blue"/>
                <Stat icon={<Clock3 size={18}/>} label="Time invested" value="3.5 hrs" detail="Your learning time" trend="This month" tone="violet"/>
                <Stat icon={<FlaskConical size={18}/>} label="Experiments" value="0" detail="Training runs completed" trend="Start your first" tone="teal"/>
                <Stat icon={<Target size={18}/>} label="Learning streak" value="3 days" detail="Keep building momentum" trend="You're on track" tone="amber"/>
              </section>

              <section className="continue-card">
                <div className="continue-copy">
                  <div className="section-kicker">PICK UP WHERE YOU LEFT OFF</div>
                  <h2>Neural Network Fundamentals</h2>
                  <p>Continue exploring how artificial neurons process information and make predictions.</p>
                  <div className="continue-meta"><span><BookOpen size={14}/> Lesson 5 of 8</span><span><Clock3 size={14}/> 12 min remaining</span></div>
                  <button className="primary-btn" onClick={() => openLearningLesson("neuron")}>Continue learning <ArrowRight size={16}/></button>
                </div>
                <div className="continue-visual">
                  <div className="visual-chip chip-one">INPUT</div><div className="visual-chip chip-two">WEIGHTS</div><div className="visual-chip chip-three">OUTPUT</div>
                  <svg viewBox="0 0 340 190" role="img" aria-label="Illustration of connected neural network nodes">
                    {[0,1,2].map((v) => <g key={v}>
                      {[38,95,152].map((y,i) => <line key={i} x1="50" y1={y} x2="170" y2={65+v*28} className="network-line"/>)}
                      <circle cx="50" cy="38" r="8" className="network-node"/><circle cx="50" cy="95" r="8" className="network-node"/><circle cx="50" cy="152" r="8" className="network-node"/>
                    </g>)}
                    {[65,93,121].map(y => <circle key={y} cx="170" cy={y} r="13" className="network-node middle-node"/>)}
                    {[65,93,121].map(y => <line key={y} x1="183" y1={y} x2="285" y2="93" className="network-line strong-line"/>)}
                    <circle cx="285" cy="93" r="19" className="network-node output-node"/>
                  </svg>
                </div>
              </section>

              <section className="section-block">
                <div className="section-heading">
                  <div><div className="section-kicker">YOUR CURRICULUM</div><h2>Learning paths</h2><p>Build knowledge one concept at a time.</p></div>
                  <button className="text-btn" onClick={() => {setSelectedLearningLesson(undefined); setPage("Learning Paths"); setShowAll(true);}}>View all paths <ArrowRight size={15}/></button>
                </div>
                <div className="module-grid">
                  {visibleModules.slice(0, showAll ? 4 : 3).map(m => <ModuleCard key={m.n} module={m} onOpen={() => openLearningLesson(({ "01":"neuron", "02":"loss", "03":"cnn", "04":"transfer-basics" } as Record<string,string>)[m.n] || "neuron")}/>)}
                </div>
                {visibleModules.length === 0 && <div className="empty-state">No modules match “{query}”. Try another search.</div>}
              </section>

              <section className="bottom-grid">
                <div className="panel next-panel">
                  <div className="panel-heading"><div><div className="section-kicker">SUGGESTED NEXT</div><h3>Understand how a model learns</h3></div><div className="panel-icon purple"><Zap size={18}/></div></div>
                  <p>Discover how predictions are compared with correct answers, and how a model adjusts its parameters.</p>
                  <div className="tag-row"><span>Loss functions</span><span>Gradient descent</span><span>Beginner</span></div>
                  <button className="secondary-btn" onClick={() => openLearningLesson("loss")}>Open lesson <ArrowUpRight size={15}/></button>
                </div>
                <div className="panel lab-panel">
                  <div className="panel-heading"><div><div className="section-kicker">PRACTICAL LEARNING</div><h3>Your AI laboratory</h3></div><div className="panel-icon green"><FlaskConical size={18}/></div></div>
                  <p>Move beyond explanations. Set up experiments and learn how real models are trained.</p>
                  <div className="lab-status"><span className="status-dot"/> Workspace ready <span className="status-note">Training not started</span></div>
                  <button className="secondary-btn" onClick={() => navigate("AI Laboratory")}>Explore laboratory <ArrowUpRight size={15}/></button>
                </div>
              </section>
              <footer className="footer"><span>DEEP LEARNING ACADEMY</span><span>Learn visually. Experiment practically. Understand deeply.</span><span>Learning curriculum build · v0.8</span></footer>
            </>
          ) : page === "Interactive Classroom" ? (
            <Classroom />
          ) : page === "Learning Paths" ? (
            <LearningPaths initialLessonId={selectedLearningLesson} />
          ) : page === "Core Concepts" ? (
            <CoreConcepts onVisualize={() => navigate("Visual Examples")} />
          ) : page === "Visual Examples" ? (
            <VisualExamples />
          ) : page === "Interactive Labs" ? (
            <Labs />
          ) : page === "Knowledge Assessment" ? (
            <LearningPaths assessmentOnly />
          ) : (
            <section className="placeholder-page">
              <div className="placeholder-icon"><Command size={27}/></div>
              <div className="eyebrow"><span className="eyebrow-dot"/> ACADEMY WORKSPACE</div>
              <h1>{page}</h1>
              <p>{pageDescriptions[page]}</p>
              <div className="coming-panel">
                <div className="coming-symbol"><Code2 size={23}/></div>
                <div><strong>This workspace is part of the build roadmap.</strong><span>We are establishing the shared interface and navigation first. This section will be implemented in its dedicated milestone.</span></div>
              </div>
              <button className="primary-btn" onClick={() => navigate("Overview")}>Back to overview <ArrowRight size={16}/></button>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

function Stat({icon,label,value,detail,trend,tone}:{icon:React.ReactNode;label:string;value:string;detail:string;trend:string;tone:string}) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-detail">{detail}</div><div className="stat-trend"><span className="trend-mark"><ArrowUpRight size={13}/></span>{trend}</div></div>;
}

function ModuleCard({module,onOpen}:{module:typeof modules[number];onOpen:()=>void}) {
  const Icon = module.icon;
  return <article className="module-card">
    <div className="module-top"><div className={`module-icon ${module.tone}`}><Icon size={21}/></div><span className="module-number">{module.n}</span></div>
    <div className="module-level">{module.level.toUpperCase()} <span>·</span> {module.lessons}</div>
    <h3>{module.title}</h3><p>{module.desc}</p>
    <div className="progress-row"><span>{module.progress > 0 ? `${module.progress}% complete` : "Not started"}</span><span>{module.progress > 0 ? "In progress" : "Start learning"}</span></div>
    <div className="progress-track"><div className={`progress-fill ${module.tone}`} style={{width:`${module.progress}%`}}/></div>
    <button className="module-open" onClick={onOpen}>{module.progress > 0 ? "Continue path" : "Explore path"} <ArrowRight size={15}/></button>
  </article>;
}

export default App;
