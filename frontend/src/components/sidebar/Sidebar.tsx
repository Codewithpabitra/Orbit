
import {
  Orbit,
  Plus,
  Search,
  MessageSquare,
  Bot,
  Settings,
  PanelLeftClose,
  ChevronDown,
  Code2,
  Database,
  Image,
} from "lucide-react";

const agents = [
  { name: "Code Agent", icon: Code2 },
  { name: "Research Agent", icon: Search },
  { name: "Data Agent", icon: Database },
  { name: "Creative Agent", icon: Image },
];

function Sidebar() {
  return (
    <aside className="flex h-screen w-[260px] shrink-0 flex-col border-r border-white/[0.08] bg-[#141414] p-4 text-white">
      {/* BRAND */}
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Orbit size={25} />
          <span className="text-lg font-semibold tracking-tight">ORBIT</span>
        </div>
        <button className="text-white/40 transition hover:text-white">
          <PanelLeftClose size={19} />
        </button>
      </div>

      {/* ACTIONS */}
      <div className="space-y-2">
        <button className="flex w-full items-center gap-3 rounded-xl bg-white px-3 py-3 text-sm font-medium text-black transition hover:bg-white/85">
          <Plus size={17} />
          New task
        </button>

        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/55 transition hover:bg-white/[0.06] hover:text-white">
          <Search size={17} />
          Search
        </button>
      </div>

      {/* AGENTS */}
      <div className="mt-9">
        <div className="mb-3 flex items-center justify-between px-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/35">
            Your agents
          </span>
          <Plus size={15} className="text-white/40" />
        </div>

        <div className="space-y-1">
          {agents.map((agent) => {
            const Icon = agent.icon;

            return (
              <button
                key={agent.name}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/55 transition hover:bg-white/[0.06] hover:text-white"
              >
                <Icon size={17} />
                {agent.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* RECENT CHATS */}
      <div className="mt-9 flex-1">
        <div className="mb-3 flex items-center justify-between px-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/35">
            Recent
          </span>
          <ChevronDown size={15} className="text-white/35" />
        </div>

        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-white/55 transition hover:bg-white/[0.06] hover:text-white">
          <MessageSquare size={16} />
          <span className="truncate">Build a landing page</span>
        </button>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-white/[0.08] pt-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/55 transition hover:bg-white/[0.06] hover:text-white">
          <Settings size={17} />
          Settings
        </button>

        <div className="mt-3 flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-semibold">
            P
          </div>
          <div>
            <p className="text-sm font-medium">My Workspace</p>
            <p className="mt-0.5 text-[11px] text-white/35">Free plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;