import { FormEvent, useEffect, useMemo, useState } from "react";

type IconName =
  | "grid" | "book" | "layers" | "calendar" | "timer" | "music" | "check"
  | "repeat" | "note" | "folder" | "target" | "chart" | "download" | "heart"
  | "settings" | "search" | "bell" | "plus" | "menu" | "arrow" | "sun"
  | "clock" | "flame" | "play" | "pause" | "rotate" | "more" | "close"
  | "chevron" | "sparkle" | "user" | "filter" | "brain";

const paths: Record<IconName, string[]> = {
  grid: ["M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"],
  book: ["M4 5.5A3.5 3.5 0 0 1 7.5 2H11v17H7.5A3.5 3.5 0 0 0 4 22z", "M20 5.5A3.5 3.5 0 0 0 16.5 2H13v17h3.5a3.5 3.5 0 0 1 3.5 3z"],
  layers: ["m12 2 9 5-9 5-9-5z", "m3 12 9 5 9-5", "m3 17 9 5 9-5"],
  calendar: ["M3 5h18v16H3z", "M16 3v4M8 3v4M3 10h18"],
  timer: ["M12 14v-4M9 2h6", "M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16z", "m18 5 2-2"],
  music: ["M9 18V5l11-2v13", "M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
  check: ["m5 12 4 4L19 6"],
  repeat: ["M17 1l4 4-4 4", "M3 11V9a4 4 0 0 1 4-4h14", "m7 23-4-4 4-4", "M21 13v2a4 4 0 0 1-4 4H3"],
  note: ["M5 3h14v18H5z", "M9 7h6M9 11h6M9 15h4"],
  folder: ["M3 6h7l2 2h9v12H3z"],
  target: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z", "M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"],
  chart: ["M4 20V10M10 20V4M16 20v-7M22 20H2"],
  download: ["M12 3v12m-5-5 5 5 5-5", "M4 19v2h16v-2"],
  heart: ["M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6a5.5 5.5 0 0 0 1-8.8z"],
  settings: ["M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z", "M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2 3.46-.1-.03a1.7 1.7 0 0 0-1.78.22l-.92.53a1.7 1.7 0 0 0-1.44 1.22V22h-4v-.12A1.7 1.7 0 0 0 8.1 20.6l-.91-.53a1.7 1.7 0 0 0-1.8-.2l-.08.04-2-3.47.08-.07A1.7 1.7 0 0 0 3.6 14.5v-1.05a1.7 1.7 0 0 0-.35-1.88l-.06-.06 2-3.46.1.03a1.7 1.7 0 0 0 1.78-.22L8 7.33A1.7 1.7 0 0 0 9.43 6.1V6h4v.12A1.7 1.7 0 0 0 14.9 7.4l.91.53a1.7 1.7 0 0 0 1.8.2l.08-.04 2 3.47-.08.07a1.7 1.7 0 0 0-.21 1.87z"],
  search: ["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z", "m21 21-4.35-4.35"],
  bell: ["M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"],
  plus: ["M12 5v14M5 12h14"],
  menu: ["M4 6h16M4 12h16M4 18h16"],
  arrow: ["M5 12h14m-6-6 6 6-6 6"],
  sun: ["M12 3v2m0 14v2M3 12h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42M7.06 16.94l-1.42 1.42", "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"],
  clock: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 6v6l4 2"],
  flame: ["M12 22c4 0 7-2.8 7-6.5 0-2.4-1.2-4.5-3.3-6.5.2 2-1 3.2-1.8 3.7.2-4.1-2-7.3-5.4-9.7.2 4.5-3.3 6.4-3.3 10.1C3 19.2 7 22 12 22z"],
  play: ["m8 5 11 7-11 7z"],
  pause: ["M8 5v14M16 5v14"],
  rotate: ["M20 7v5h-5", "M20 12a8 8 0 1 1-2.34-5.66L20 9"],
  more: ["M5 12h.01M12 12h.01M19 12h.01"],
  close: ["m6 6 12 12M18 6 6 18"],
  chevron: ["m9 18 6-6-6-6"],
  sparkle: ["m12 3 1.4 4.2L18 9l-4.6 1.8L12 15l-1.4-4.2L6 9l4.6-1.8z"],
  user: ["M20 21a8 8 0 0 0-16 0", "M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z"],
  filter: ["M4 5h16l-6 7v6l-4 2v-8z"],
  brain: ["M9.5 4A3.5 3.5 0 0 0 6 7.5c0 .3.04.6.11.86A3.5 3.5 0 0 0 5 15.1V16a4 4 0 0 0 4 4h1V4z", "M14.5 4A3.5 3.5 0 0 1 18 7.5c0 .3-.04.6-.11.86A3.5 3.5 0 0 1 19 15.1V16a4 4 0 0 1-4 4h-1V4z"],
};

function Icon({ name, size = 19, fill = "none" }: { name: IconName; size?: number; fill?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name].map((d, i) => <path d={d} key={i} />)}
    </svg>
  );
}

const nav = [
  ["Dashboard", "grid"], ["Meus estudos", "book"], ["Disciplinas", "layers"],
  ["Cronograma", "calendar"], ["Pomodoro", "timer"], ["Playlists", "music"],
  ["Tarefas", "check"], ["Revisões", "repeat"], ["Anotações", "note"],
  ["Biblioteca", "folder"], ["Metas e hábitos", "target"], ["Relatórios", "chart"],
  ["Gerar documentos", "download"], ["Momento com Deus", "heart"], ["Configurações", "settings"],
] as [string, IconName][];

type Task = { id: number; title: string; subject: string; due: string; priority: "Alta" | "Média" | "Baixa"; done: boolean };
type Habit = { id: number; title: string; icon: IconName; done: boolean; streak: number };

const initialTasks: Task[] = [
  { id: 1, title: "Revisar estruturas de dados", subject: "Algoritmos", due: "Hoje, 18:00", priority: "Alta", done: false },
  { id: 2, title: "Lista de exercícios — Grafos", subject: "Algoritmos", due: "Amanhã", priority: "Média", done: false },
  { id: 3, title: "Ler capítulo 4", subject: "Eng. de Software", due: "28 Mai", priority: "Baixa", done: true },
];

const initialHabits: Habit[] = [
  { id: 1, title: "Estudar diariamente", icon: "book", done: true, streak: 12 },
  { id: 2, title: "Revisar conteúdos", icon: "repeat", done: true, streak: 6 },
  { id: 3, title: "Resolver exercícios", icon: "brain", done: false, streak: 3 },
  { id: 4, title: "Organizar o próximo dia", icon: "calendar", done: false, streak: 8 },
];

function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initial;
    } catch { return initial; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]);
  return [value, setValue] as const;
}

function Sidebar({ active, setActive, open, onClose }: { active: string; setActive: (v: string) => void; open: boolean; onClose: () => void }) {
  return (
    <>
      {open && <button className="scrim" onClick={onClose} aria-label="Fechar menu" />}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Icon name="sparkle" size={22} /></div>
          <div><strong>UZU<span>MAKI</span></strong><small>Gestão inteligente de estudos</small></div>
          <button className="mobile-close" onClick={onClose}><Icon name="close" /></button>
        </div>
        <nav className="nav-list">
          {nav.map(([label, icon]) => (
            <button key={label} className={active === label ? "active" : ""} onClick={() => { setActive(label); onClose(); }}>
              <Icon name={icon} size={18} /><span>{label}</span>
              {label === "Tarefas" && <b className="nav-count">4</b>}
            </button>
          ))}
        </nav>
        <div className="sidebar-card">
          <div className="sidebar-card-icon"><Icon name="flame" size={18} /></div>
          <div><strong>12 dias de foco</strong><span>Seu melhor: 18 dias</span></div>
          <div className="mini-progress"><i style={{ width: "67%" }} /></div>
        </div>
        <button className="profile-row">
          <div className="avatar">U</div>
          <div><strong>Uzumaki</strong><span>Plano pessoal</span></div>
          <Icon name="more" />
        </button>
      </aside>
    </>
  );
}

function Header({ page, onMenu }: { page: string; onMenu: () => void }) {
  const [search, setSearch] = useState(false);
  return (
    <header className="topbar">
      <div className="topbar-title">
        <button className="menu-btn" onClick={onMenu}><Icon name="menu" /></button>
        <div><span>{page}</span><small>terça-feira, 27 de maio</small></div>
      </div>
      <div className="header-actions">
        {search && <input autoFocus className="header-search" placeholder="Buscar no Uzumaki..." onBlur={() => !search && setSearch(false)} />}
        <button className="icon-btn" onClick={() => setSearch(!search)} aria-label="Buscar"><Icon name="search" /></button>
        <button className="icon-btn has-dot" onClick={() => alert("Você está em dia. Nenhuma nova notificação.")} aria-label="Notificações"><Icon name="bell" /></button>
        <button className="focus-pill" onClick={() => alert("Modo foco visual ativado. Inicie uma sessão no Pomodoro.")}><Icon name="sun" size={17} /> Modo foco</button>
      </div>
    </header>
  );
}

function ProgressRing({ value }: { value: number }) {
  return (
    <div className="ring" style={{ background: `conic-gradient(#38bdf8 ${value}%, #20314b ${value}% 100%)` }}>
      <div><strong>{value}%</strong><span>da meta</span></div>
    </div>
  );
}

function Dashboard({ tasks, setTasks, habits, setHabits, goTo }: {
  tasks: Task[]; setTasks: (v: Task[]) => void; habits: Habit[]; setHabits: (v: Habit[]) => void; goTo: (v: string) => void;
}) {
  const [quick, setQuick] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [favorite, setFavorite] = useStoredState("sf-verse-favorite", false);
  const [read, setRead] = useStoredState("sf-verse-read", false);
  const addQuick = (e: FormEvent) => {
    e.preventDefault();
    if (!quick.trim()) return;
    setTasks([{ id: Date.now(), title: quick, subject: "Geral", due: "Hoje", priority: "Média", done: false }, ...tasks]);
    setQuick("");
  };
  const studied = 3.75;
  const goal = 5;

  return (
    <div className="page dashboard">
      <section className="welcome-row">
        <div>
          <div className="eyebrow"><span /> TERÇA-FEIRA · 27 DE MAIO</div>
          <h1>Bom dia, <span>Uzumaki.</span></h1>
          <p>Organize seu foco. Continue construindo seu progresso, um dia de cada vez.</p>
        </div>
        <form className="quick-add" onSubmit={addQuick}>
          <Icon name="plus" size={18} />
          <input value={quick} onChange={(e) => setQuick(e.target.value)} placeholder="Adicionar tarefa rápida..." />
          <button>Adicionar</button>
        </form>
      </section>

      <section className="verse-card">
        <div className="verse-glow" />
        <div className="verse-side">
          <div className="verse-icon"><Icon name="book" size={25} /></div>
          <span>MOMENTO COM DEUS</span>
          <small>Versículo do dia</small>
        </div>
        <div className="verse-main">
          <div className="quote-mark">“</div>
          <blockquote>“Tudo posso naquele que me fortalece.”</blockquote>
          <cite>Filipenses 4:13</cite>
          {expanded && (
            <div className="reflection">
              <strong>Reflexão para hoje</strong>
              <p>A verdadeira força não está em nunca se cansar, mas em saber onde renovar a esperança. Leve essa confiança para os desafios de hoje e avance com serenidade.</p>
            </div>
          )}
        </div>
        <div className="verse-actions">
          <button className={favorite ? "liked" : ""} onClick={() => setFavorite(!favorite)} aria-label="Favoritar"><Icon name="heart" fill={favorite ? "currentColor" : "none"} /></button>
          <button className="text-btn" onClick={() => setExpanded(!expanded)}>{expanded ? "Mostrar menos" : "Refletir agora"} <Icon name={expanded ? "chevron" : "arrow"} size={16} /></button>
          <button className={`read-btn ${read ? "read" : ""}`} onClick={() => setRead(!read)}><Icon name="check" size={15} /> {read ? "Lido hoje" : "Marcar como lido"}</button>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card featured">
          <div className="stat-icon blue"><Icon name="clock" /></div>
          <div><span>HORAS HOJE</span><strong>3h <em>45min</em></strong><small><b>↑ 12%</b> comparado a ontem</small></div>
          <ProgressRing value={75} />
        </div>
        <div className="stat-card">
          <div className="stat-icon purple"><Icon name="timer" /></div>
          <div><span>SESSÕES</span><strong>5</strong><small>4 foco · 1 revisão</small></div>
          <div className="tiny-bars"><i /><i /><i /><i /><i className="muted" /></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><Icon name="check" /></div>
          <div><span>CONCLUÍDOS</span><strong>7</strong><small><b>3</b> conteúdos hoje</small></div>
          <div className="stat-chip">+3</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon amber"><Icon name="flame" /></div>
          <div><span>SEQUÊNCIA</span><strong>12 <em>dias</em></strong><small>Melhor: 18 dias</small></div>
          <div className="week-dots">{["S","T","Q","Q","S","S","D"].map((x,i)=><i className={i<5 ? "on" : ""} key={i}>{x}</i>)}</div>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="panel progress-panel">
          <div className="panel-head"><div><span>PROGRESSO SEMANAL</span><h2>Seu ritmo esta semana</h2></div><button onClick={() => goTo("Relatórios")}>Ver relatório <Icon name="arrow" size={15}/></button></div>
          <div className="chart-area">
            <div className="chart-y"><span>6h</span><span>4h</span><span>2h</span><span>0h</span></div>
            <div className="bars">
              {[["SEG", 54, "2h42"], ["TER", 75, "3h45"], ["QUA", 42, "2h05"], ["QUI", 88, "4h24"], ["SEX", 64, "3h12"], ["SÁB", 32, "1h36"], ["DOM", 8, ""]].map(([d,h,t],i) => (
                <div className="bar-item" key={d}><div className="bar-track"><i className={i === 1 ? "today" : ""} style={{ height: `${h}%` }}><b>{t}</b></i></div><span>{d}</span></div>
              ))}
            </div>
          </div>
          <div className="chart-summary"><div><Icon name="clock" /><span><b>17h 44min</b> esta semana</span></div><div><span className="trend">↗ 8%</span> vs. semana anterior</div></div>
        </div>

        <div className="panel today-panel">
          <div className="panel-head"><div><span>PLANEJAMENTO</span><h2>Hoje</h2></div><button className="round-plus" onClick={() => goTo("Cronograma")}><Icon name="plus" /></button></div>
          <div className="timeline">
            <div className="time-row done"><time>08:00</time><i /><div><span>CONCLUÍDO</span><strong>Algoritmos e Estruturas</strong><small>Notação Big O · 50 min</small></div></div>
            <div className="time-row current"><time>14:00</time><i /><div><span>PRÓXIMO · EM 25 MIN</span><strong>Cálculo Numérico</strong><small>Método de Newton · 1h 30min</small><button onClick={() => goTo("Pomodoro")}><Icon name="play" size={13} fill="currentColor"/> Iniciar</button></div></div>
            <div className="time-row"><time>16:30</time><i /><div><span>PLANEJADO</span><strong>Projeto de Robótica</strong><small>Sensores IoT · 1h</small></div></div>
          </div>
          <button className="full-link" onClick={() => goTo("Cronograma")}>Ver cronograma completo <Icon name="arrow" size={15} /></button>
        </div>

        <div className="panel tasks-panel">
          <div className="panel-head"><div><span>PRIORIDADES</span><h2>Tarefas para hoje</h2></div><button onClick={() => goTo("Tarefas")}>Ver todas <Icon name="arrow" size={15}/></button></div>
          <div className="task-list">
            {tasks.slice(0, 3).map(task => (
              <label className={`task-row ${task.done ? "done" : ""}`} key={task.id}>
                <input type="checkbox" checked={task.done} onChange={() => setTasks(tasks.map(t => t.id === task.id ? {...t, done: !t.done} : t))} />
                <i><Icon name="check" size={13}/></i>
                <div><strong>{task.title}</strong><span>{task.subject} · {task.due}</span></div>
                <b className={`priority ${task.priority.toLowerCase().replace("é","e")}`}>{task.priority}</b>
              </label>
            ))}
          </div>
          <button className="add-task-line" onClick={() => document.querySelector<HTMLInputElement>(".quick-add input")?.focus()}><Icon name="plus" size={16}/> Adicionar nova tarefa</button>
        </div>

        <div className="panel habits-panel">
          <div className="panel-head"><div><span>CONSISTÊNCIA</span><h2>Hábitos de hoje</h2></div><div className="habit-score">2/4</div></div>
          <div className="habit-list">
            {habits.map(h => (
              <button className={h.done ? "done" : ""} key={h.id} onClick={() => setHabits(habits.map(x => x.id === h.id ? {...x, done: !x.done} : x))}>
                <i><Icon name={h.icon} size={17}/></i><span>{h.title}<small><Icon name="flame" size={11}/> {h.streak} dias</small></span><b><Icon name="check" size={13}/></b>
              </button>
            ))}
          </div>
          <div className="habit-progress"><div><span>Progresso diário</span><b>{Math.round(habits.filter(h=>h.done).length / habits.length * 100)}%</b></div><i><em style={{width: `${habits.filter(h=>h.done).length / habits.length * 100}%`}} /></i></div>
        </div>
      </section>

      <section className="footer-quote"><Icon name="sparkle" /><p>“O sucesso é a soma de pequenos esforços repetidos dia após dia.” <span>— Robert Collier</span></p><b>DADOS DE DEMONSTRAÇÃO</b></section>
    </div>
  );
}

function Pomodoro() {
  const [mode, setMode] = useState<"Foco" | "Pausa">("Foco");
  const [seconds, setSeconds] = useStoredState("sf-timer", 25 * 60);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds(Math.max(0, seconds - 1)), 1000);
    if (seconds === 0) { setRunning(false); alert("Ciclo concluído!"); }
    return () => window.clearInterval(id);
  }, [running, seconds, setSeconds]);
  const reset = () => { setRunning(false); setSeconds(mode === "Foco" ? 1500 : 300); };
  const changeMode = (m: "Foco" | "Pausa") => { setMode(m); setRunning(false); setSeconds(m === "Foco" ? 1500 : 300); };
  return (
    <div className="page module-page">
      <div className="module-hero"><div><span>CENTRAL DE FOCO</span><h1>Proteja seu tempo de concentração.</h1><p>O tempo de pausa é separado automaticamente das suas horas líquidas.</p></div><div className="hero-badge"><Icon name="flame"/> 12 dias de sequência</div></div>
      <div className="focus-layout">
        <section className="panel timer-card">
          <div className="mode-tabs"><button className={mode==="Foco"?"active":""} onClick={()=>changeMode("Foco")}>Foco</button><button className={mode==="Pausa"?"active":""} onClick={()=>changeMode("Pausa")}>Pausa</button></div>
          <div className="timer-ring"><div><span>{String(Math.floor(seconds/60)).padStart(2,"0")}:{String(seconds%60).padStart(2,"0")}</span><small>{mode === "Foco" ? "TEMPO DE FOCO" : "RECUPERE A ENERGIA"}</small></div></div>
          <div className="timer-controls"><button onClick={reset}><Icon name="rotate"/></button><button className="main-control" onClick={()=>setRunning(!running)}><Icon name={running?"pause":"play"} fill="currentColor"/>{running?"Pausar":"Iniciar foco"}</button><button onClick={()=>setSeconds(seconds+300)}>+5</button></div>
          <div className="session-select"><label>Disciplina<select><option>Algoritmos e Estruturas</option><option>Cálculo Numérico</option><option>Engenharia de Software</option></select></label><label>Conteúdo<select><option>Notação Big O</option><option>Grafos</option><option>Árvores</option></select></label></div>
        </section>
        <aside className="panel performance">
          <span>DESEMPENHO DE HOJE</span><h2>Seu foco em números</h2>
          <div className="performance-main"><strong>3h 45min</strong><small>tempo líquido de estudo</small></div>
          {[["Meta diária","3h45 / 5h","75%"],["Sessões concluídas","5 sessões","62%"],["Tempo em pausas","42 minutos","28%"]].map(x=><div className="metric" key={x[0]}><div><span>{x[0]}</span><b>{x[1]}</b></div><i><em style={{width:x[2]}}/></i></div>)}
          <div className="focus-tip"><Icon name="sparkle"/><p>Sua melhor janela de foco hoje foi entre <strong>08:00 e 10:00.</strong></p></div>
        </aside>
      </div>
    </div>
  );
}

function TasksPage({ tasks, setTasks }: { tasks: Task[]; setTasks: (v: Task[]) => void }) {
  const [title, setTitle] = useState("");
  const add = (e: FormEvent) => { e.preventDefault(); if(title.trim()){setTasks([...tasks,{id:Date.now(),title,subject:"Geral",due:"Hoje",priority:"Média",done:false}]);setTitle("");}};
  const columns = [["A fazer", tasks.filter(t=>!t.done)], ["Em andamento", tasks.filter(t=>!t.done).slice(0,1)], ["Concluído", tasks.filter(t=>t.done)]] as const;
  return <div className="page module-page"><div className="module-hero"><div><span>ORGANIZAÇÃO ACADÊMICA</span><h1>Tarefas e prazos</h1><p>Visualize o que precisa de atenção e mantenha suas entregas em movimento.</p></div><form className="page-add" onSubmit={add}><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Nova tarefa..."/><button><Icon name="plus"/> Criar tarefa</button></form></div><div className="kanban">{columns.map(([name,items],ci)=><section className="kanban-col" key={name}><header><h2>{name}</h2><span>{items.length}</span></header>{items.map((t,i)=><article className="kanban-card" key={`${ci}-${t.id}-${i}`}><div><span className={`priority ${t.priority.toLowerCase().replace("é","e")}`}>{t.priority}</span><button onClick={()=>setTasks(tasks.filter(x=>x.id!==t.id))}><Icon name="close" size={15}/></button></div><h3>{t.title}</h3><p>{t.subject}</p><footer><span><Icon name="calendar" size={14}/>{t.due}</span>{ci<2&&<button onClick={()=>setTasks(tasks.map(x=>x.id===t.id?{...x,done:true}:x))}><Icon name="check" size={14}/></button>}</footer></article>)}<button className="kanban-add" onClick={()=>document.querySelector<HTMLInputElement>(".page-add input")?.focus()}><Icon name="plus" size={15}/> Adicionar cartão</button></section>)}</div></div>;
}

const moduleContent: Record<string, { eyebrow: string; title: string; copy: string; icon: IconName; items: [string,string,string][] }> = {
  "Meus estudos": { eyebrow:"CENTRAL DE APRENDIZADO", title:"Todos os seus estudos, em um só lugar.", copy:"Acompanhe conteúdos, horas investidas e o progresso de cada área.", icon:"book", items:[["Algoritmos e Estruturas","72%","18h 30min"],["Cálculo Numérico","48%","10h 15min"],["Robótica e IoT","35%","7h 40min"]] },
  "Disciplinas": { eyebrow:"ORGANIZAÇÃO", title:"Disciplinas", copy:"Gerencie prioridades, prazos e conteúdos por disciplina.", icon:"layers", items:[["Algoritmos","Em andamento","Alta prioridade"],["Engenharia de Software","Em andamento","Média prioridade"],["Projeto Integrador","Não iniciado","Prazo: 12 Jun"]] },
  "Cronograma": { eyebrow:"PLANEJAMENTO", title:"Construa uma semana que funciona.", copy:"Distribua blocos de foco respeitando suas prioridades e energia.", icon:"calendar", items:[["08:00","Algoritmos","Notação Big O"],["14:00","Cálculo Numérico","Método de Newton"],["16:30","Robótica e IoT","Sensores e integração"]] },
  "Playlists": { eyebrow:"AMBIENTE DE CONCENTRAÇÃO", title:"A trilha sonora do seu foco.", copy:"Organize playlists para acompanhar suas melhores sessões.", icon:"music", items:[["Deep focus","Instrumental","12 faixas"],["Peaceful piano","Música clássica","24 faixas"],["Nature flow","Sons da natureza","8 faixas"]] },
  "Revisões": { eyebrow:"REVISÃO ESPAÇADA", title:"Aprenda hoje. Lembre amanhã.", copy:"Revisões programadas nos intervalos certos para consolidar o aprendizado.", icon:"repeat", items:[["Notação Big O","Revisar hoje","7 dias"],["Método de Newton","Amanhã","3 dias"],["Padrões de projeto","30 Mai","15 dias"]] },
  "Anotações": { eyebrow:"CADERNO DIGITAL", title:"Ideias claras, sempre à mão.", copy:"Capture resumos, dúvidas e descobertas enquanto aprende.", icon:"note", items:[["Complexidade assintótica","Algoritmos","Atualizada hoje"],["Resumo — Clean Code","Leitura","Ontem"],["Dúvidas da aula 08","Cálculo","24 Mai"]] },
  "Biblioteca": { eyebrow:"MATERIAIS", title:"Sua biblioteca de conhecimento.", copy:"Encontre rapidamente artigos, PDFs, links e documentações.", icon:"folder", items:[["Introduction to Algorithms","PDF · 14 MB","Algoritmos"],["React Documentation","Link externo","Programação"],["Aula 06 — Grafos","Slides · 8 MB","Algoritmos"]] },
  "Metas e hábitos": { eyebrow:"EVOLUÇÃO CONTÍNUA", title:"Metas que viram rotina.", copy:"Transforme objetivos grandes em pequenos avanços consistentes.", icon:"target", items:[["Meta diária","3h45 de 5h","75%"],["Meta semanal","17h44 de 25h","71%"],["Conteúdos concluídos","7 de 10","70%"]] },
  "Relatórios": { eyebrow:"ANÁLISE DE DESEMPENHO", title:"Entenda o seu progresso.", copy:"Dados claros para ajustar sua rotina sem medir evolução apenas por horas.", icon:"chart", items:[["Horas líquidas","17h 44min","+8%"],["Conteúdos concluídos","12","+20%"],["Consistência","12 dias","Melhor: 18"]] },
  "Gerar documentos": { eyebrow:"PLANEJAMENTO E EXPORTAÇÃO", title:"Seus dados, prontos para compartilhar.", copy:"Prepare relatórios, cronogramas e planilhas com visual profissional.", icon:"download", items:[["Relatório semanal","PDF","27 Mai"],["Controle de estudos","XLSX","Esta semana"],["Conteúdos pendentes","CSV","Atualizado agora"]] },
  "Momento com Deus": { eyebrow:"PAUSA E REFLEXÃO", title:"Um momento para fortalecer a fé.", copy:"Versículos, aprendizados e orações reunidos em um espaço de tranquilidade.", icon:"heart", items:[["Filipenses 4:13","Versículo de hoje","Lido"],["Provérbios 16:3","26 Mai","Favorito"],["Isaías 41:10","25 Mai","Anotação salva"]] },
  "Configurações": { eyebrow:"PREFERÊNCIAS", title:"Seu Uzumaki, do seu jeito.", copy:"Ajuste perfil, metas, notificações e preferências de foco.", icon:"settings", items:[["Perfil e conta","Uzumaki","Editar"],["Meta diária","5 horas","Ajustar"],["Pomodoro padrão","25 / 5 min","Configurar"]] },
};

function GenericModule({ name }: { name: string }) {
  const data = moduleContent[name];
  const [items, setItems] = useState(data.items);
  const add = () => {
    const value = prompt(`Adicionar em ${name}:`);
    if (value?.trim()) setItems([...items, [value, "Novo item", "Agora"]]);
  };
  return <div className="page module-page"><div className="module-hero"><div><span>{data.eyebrow}</span><h1>{data.title}</h1><p>{data.copy}</p></div><button className="primary-btn" onClick={add}><Icon name="plus"/> Adicionar novo</button></div><section className="panel module-list"><div className="module-list-head"><div className="large-icon"><Icon name={data.icon} size={27}/></div><div><span>VISÃO GERAL</span><h2>{name}</h2></div><button onClick={()=>alert("Filtros prontos para uso nesta visualização.")}><Icon name="filter"/> Filtrar</button></div>{items.map((item,i)=><article key={`${item[0]}-${i}`}><div className="item-number">{String(i+1).padStart(2,"0")}</div><div><h3>{item[0]}</h3><p>{item[1]}</p></div><div className="item-status"><span>{item[2]}</span>{name === "Meus estudos" || name === "Metas e hábitos" ? <i><em style={{width:item[1].includes("%")?item[1].split(" ").pop():item[1]}}/></i>:null}</div><button onClick={()=>alert(`${item[0]} selecionado.`)}><Icon name="arrow"/></button></article>)}</section><div className="empty-hint"><Icon name="sparkle"/><p>Este módulo usa dados demonstrativos no frontend. Adicione seus próprios itens para personalizar a visualização.</p></div></div>;
}

export default function App() {
  const [active, setActive] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [tasks, setTasks] = useStoredState<Task[]>("sf-tasks", initialTasks);
  const [habits, setHabits] = useStoredState<Habit[]>("sf-habits", initialHabits);
  const content = useMemo(() => {
    if (active === "Dashboard") return <Dashboard tasks={tasks} setTasks={setTasks} habits={habits} setHabits={setHabits} goTo={setActive}/>;
    if (active === "Pomodoro") return <Pomodoro />;
    if (active === "Tarefas") return <TasksPage tasks={tasks} setTasks={setTasks}/>;
    return <GenericModule name={active}/>;
  }, [active, tasks, habits, setTasks, setHabits]);
  return (
    <div className="app-shell">
      <Sidebar active={active} setActive={setActive} open={menuOpen} onClose={()=>setMenuOpen(false)} />
      <main className="main">
        <Header page={active} onMenu={()=>setMenuOpen(true)} />
        {content}
      </main>
    </div>
  );
}
