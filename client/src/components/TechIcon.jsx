import {
  Atom,
  BarChart3,
  Bot,
  Braces,
  Cloud,
  Code2,
  Coffee,
  Database,
  FileSpreadsheet,
  GitBranch,
  Github,
  Layers,
  PieChart,
  Send,
  Server,
  Sparkles,
  Table2,
  Terminal,
  Webhook,
} from 'lucide-react';

const ICON_MAP = {
  java: { Icon: Coffee, color: 'text-orange-300 bg-orange-500/12 border-orange-500/25' },
  javascript: { Icon: Braces, color: 'text-amber-300 bg-amber-500/12 border-amber-500/25' },
  python: { Icon: Terminal, color: 'text-sky-300 bg-sky-500/12 border-sky-500/25' },
  react: { Icon: Atom, color: 'text-cyan-300 bg-cyan-500/12 border-cyan-500/25' },
  html: { Icon: Code2, color: 'text-orange-300 bg-orange-500/12 border-orange-500/25' },
  css: { Icon: Layers, color: 'text-indigo-300 bg-indigo-500/12 border-indigo-500/25' },
  nodejs: { Icon: Server, color: 'text-emerald-300 bg-emerald-500/12 border-emerald-500/25' },
  express: { Icon: Server, color: 'text-slate-200 bg-white/10 border-white/15' },
  api: { Icon: Webhook, color: 'text-sky-300 bg-sky-500/12 border-sky-500/25' },
  mongodb: { Icon: Database, color: 'text-emerald-300 bg-emerald-500/12 border-emerald-500/25' },
  mysql: { Icon: Database, color: 'text-cyan-300 bg-cyan-500/12 border-cyan-500/25' },
  sql: { Icon: Table2, color: 'text-teal-300 bg-teal-500/12 border-teal-500/25' },
  openai: { Icon: Sparkles, color: 'text-violet-300 bg-violet-500/12 border-violet-500/25' },
  ai: { Icon: Bot, color: 'text-fuchsia-300 bg-fuchsia-500/12 border-fuchsia-500/25' },
  feedback: { Icon: Sparkles, color: 'text-purple-300 bg-purple-500/12 border-purple-500/25' },
  powerbi: { Icon: BarChart3, color: 'text-amber-300 bg-amber-500/12 border-amber-500/25' },
  tableau: { Icon: PieChart, color: 'text-indigo-300 bg-indigo-500/12 border-indigo-500/25' },
  pandas: { Icon: Table2, color: 'text-sky-300 bg-sky-500/12 border-sky-500/25' },
  excel: { Icon: FileSpreadsheet, color: 'text-emerald-300 bg-emerald-500/12 border-emerald-500/25' },
  dax: { Icon: BarChart3, color: 'text-violet-300 bg-violet-500/12 border-violet-500/25' },
  git: { Icon: GitBranch, color: 'text-rose-300 bg-rose-500/12 border-rose-500/25' },
  github: { Icon: Github, color: 'text-slate-200 bg-white/10 border-white/15' },
  postman: { Icon: Send, color: 'text-orange-300 bg-orange-500/12 border-orange-500/25' },
  aws: { Icon: Cloud, color: 'text-amber-300 bg-amber-500/12 border-amber-500/25' },
};

export default function TechIcon({ name, className = 'w-9 h-9' }) {
  const entry = ICON_MAP[name] || {
    Icon: Code2,
    color: 'text-violet-300 bg-violet-500/12 border-violet-500/25',
  };
  const { Icon, color } = entry;

  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg border shrink-0 ${color} ${className}`}
    >
      <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.9} />
    </span>
  );
}
