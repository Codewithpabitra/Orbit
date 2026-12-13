import {
  Orbit,
  Search,
  Plus,
  Share2,
  ArrowUpRight,
  Bot,
  Database,
  Image,
  Code2,
  Sparkles,
  Menu,
} from "lucide-react";

const agents = [
  { name: "Launch Bot", role: "Product assistant", icon: Bot, color: "text-white", bg: "bg-[#343434]" },
  { name: "Data Bot", role: "Data analyst", icon: Database, color: "text-[#b6a5ff]", bg: "bg-[#29243c]" },
  { name: "Media Bot", role: "Creative assistant", icon: Image, color: "text-[#f18ac1]", bg: "bg-[#382536]" },
  { name: "Code Bot", role: "Software engineer", icon: Code2, color: "text-[#9ed8c2]", bg: "bg-[#23342f]" },
];

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#111110] text-white">
      {/* NAVBAR */}
      <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between border-b border-white/[0.06] px-6 md:px-12">
        <a href="#" className="flex items-center gap-2">
          <Orbit size={27} strokeWidth={1.7} />
          <span className="text-lg font-semibold tracking-tight">ORBIT</span>
        </a>

        <div className="hidden items-center gap-9 text-[13px] font-medium text-white/55 md:flex">
          <a href="#product" className="text-white hover:text-white">Product</a>
          <a href="#agents" className="transition hover:text-white">Agents</a>
          <a href="#developers" className="transition hover:text-white">Developers</a>
          <a href="#resources" className="transition hover:text-white">Resources</a>
        </div>

        <div className="hidden items-center gap-6 md:flex">
          <a href="#contact" className="text-[13px] text-white/65 transition hover:text-white">
            Contact
          </a>
          <a
            href="http://localhost:5173/app"
            className="rounded-full border border-white/15 px-5 py-2.5 text-[13px] font-medium transition hover:border-white/40 hover:bg-white/5"
          >
            Launch ORBIT <ArrowUpRight size={14} className="ml-1 inline" />
          </a>
        </div>

        <button className="text-white md:hidden" aria-label="Open menu">
          <Menu size={23} />
        </button>
      </nav>

      {/* HERO */}
      <section className="mx-auto grid max-w-310 grid-cols-1 gap-10 px-6 pb-16 pt-20 md:grid-cols-[1.7fr_0.8fr] md:items-center md:px-10 md:pb-20 md:pt-24">
        <div>
          <div className="mb-8 flex items-center gap-4 text-xs">
            <span className="font-semibold tracking-wide">ORBIT AI</span>
            <span className="h-4 w-px bg-white/20" />
            <span className="text-white/45">Your autonomous AI workforce</span>
          </div>

          <h1 className="max-w-200 text-7xl font-medium leading-[0.99] tracking-[-0.03em]">
            AI agents that <br /> get things done.
          </h1>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="http://localhost:5173/app"
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/85"
            >
              Launch ORBIT <ArrowUpRight size={15} className="ml-1 inline" />
            </a>
            <a
              href="#agents"
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium transition hover:border-white/40 hover:bg-white/5"
            >
              Explore agents
            </a>
          </div>
        </div>

        <div className="max-w-[350px] md:ml-auto md:pt-12">
          <p className="text-lg leading-[1.7] text-white/50">
            <span className="font-medium text-white">
              One intelligent workspace.
            </span>{" "}
            Multiple AI agents that plan, use tools, collaborate, and turn your
            instructions into completed work.
          </p>
        </div>
      </section>

      {/* PRODUCT PREVIEW */}
      <section id="product" className="mx-auto max-w-[1240px] px-6 pb-24 md:px-10">
        <div className="overflow-hidden rounded-[20px] border border-white/[0.12] bg-[#191919] shadow-2xl shadow-black/30">
          {/* WINDOW HEADER */}
          <div className="flex h-14 items-center justify-between border-b border-white/[0.08] px-5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff625a]" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd44]" />
              <span className="h-3 w-3 rounded-full bg-[#00ca4e]" />
            </div>

            <div className="hidden items-center gap-2 text-xs text-white/70 sm:flex">
              <Orbit size={15} className="text-white" />
              ORBIT WORKSPACE
            </div>

            <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/60">
              Preview
            </span>
          </div>

          {/* APP LAYOUT */}
          <div className="grid min-h-[410px] grid-cols-1 sm:grid-cols-[235px_1fr]">
            {/* SIDEBAR */}
            <aside className="border-b border-white/[0.08] bg-[#151515] p-4 sm:border-b-0 sm:border-r">
              <div className="mb-6 flex items-center justify-between">
                <span className="text-sm font-semibold tracking-wide">ORBIT</span>
                <div className="flex gap-3 text-white/45">
                  <Search size={17} />
                  <Plus size={18} />
                </div>
              </div>

              <p className="mb-3 px-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
                Your agents
              </p>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-1">
                {agents.map((agent, index) => {
                  const Icon = agent.icon;
                  return (
                    <div
                      key={agent.name}
                      className={`flex items-center gap-3 rounded-xl p-2.5 transition ${
                        index === 0 ? "bg-white/[0.09]" : "hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${agent.bg}`}>
                        <Icon size={21} className={agent.color} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium">{agent.name}</p>
                        <p className="mt-1 hidden text-[10px] text-white/35 sm:block">
                          {agent.role}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 hidden rounded-xl border border-white/[0.08] p-3 sm:block">
                <div className="mb-2 flex items-center gap-2 text-xs text-white/65">
                  <Sparkles size={14} />
                  Agent activity
                </div>
                <p className="text-[11px] leading-5 text-white/35">
                  Your agents are ready to take on their next task.
                </p>
              </div>
            </aside>

            {/* CHAT AREA */}
            <div className="flex min-h-[410px] flex-col bg-[#1b1b1b]">
              <div className="flex h-14 items-center justify-between border-b border-white/[0.07] px-5">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
                    <Bot size={15} />
                  </span>
                  Launch Bot
                  <span className="ml-1 h-1.5 w-1.5 rounded-full bg-[#72c9a4]" />
                </div>
                <button className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/65">
                  <Share2 size={13} /> Share
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-center gap-6 p-5 sm:px-10">
                <p className="text-center text-[11px] text-white/35">
                  Today · 9:41 AM
                </p>

                <div className="max-w-[540px] rounded-2xl rounded-tl-sm bg-[#303030] p-4 text-sm leading-6 text-white/85">
                  I need a launch plan for my new product. Research the market,
                  identify competitors, and prepare a launch strategy.
                </div>

                <div className="ml-auto flex max-w-[540px] items-start gap-3">
                  <div className="rounded-2xl rounded-tr-sm border border-white/[0.09] bg-[#222222] p-4 text-sm leading-6 text-white/80">
                    Absolutely. I'll break this down into research, competitor
                    analysis, and a launch strategy. I'll coordinate the right
                    agents to get it done.
                  </div>
                  <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-black">
                    <Orbit size={17} />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px] text-white/40">
                  <span className="rounded-full border border-white/10 px-3 py-1.5">
                    <Database size={12} className="mr-1 inline" /> Research agent
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1.5">
                    <Code2 size={12} className="mr-1 inline" /> Strategy agent
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1.5">
                    <Sparkles size={12} className="mr-1 inline" /> Planning
                  </span>
                </div>
              </div>

              {/* INPUT PREVIEW */}
              <div className="px-5 pb-5 sm:px-10">
                <div className="flex items-center justify-between rounded-2xl border border-white/[0.12] bg-[#242424] px-4 py-3">
                  <span className="text-xs text-white/35">
                    Give ORBIT a task...
                  </span>
                  <button className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black">
                    <ArrowUpRight size={17} />
                  </button>
                </div>
                <p className="mt-3 text-center text-[10px] text-white/25">
                  ORBIT can make mistakes. Review important actions before execution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AGENTS INTRO */}
      <section id="agents" className="mx-auto max-w-[1240px] px-6 pb-28 md:px-10">
        <div className="border-t border-white/[0.1] pt-12">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">
            More than a chatbot
          </p>
          <h2 className="max-w-[700px] text-4xl font-medium leading-tight tracking-[-0.05em] md:text-6xl">
            Give work to your agents.
            <span className="text-white/35"> Get results back.</span>
          </h2>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] px-6 py-7 md:px-12">
        <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-4 text-xs text-white/40 sm:flex-row">
          <span className="flex items-center gap-2 text-white/75">
            <Orbit size={16} /> ORBIT
          </span>
          <span>Built for work that moves forward. © 2026 ORBIT.</span>
        </div>
      </footer>
    </main>
  );
}

export default App;