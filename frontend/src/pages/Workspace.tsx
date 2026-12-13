import { useState, type FormEvent } from "react";
import {
  Sparkles,
  ArrowUp,
  Paperclip,
  Plus,
  Bot,
  LoaderCircle,
} from "lucide-react";
import Sidebar from "../components/sidebar/Sidebar";
import { sendMessage } from "../services/api";

import MessageBubble from "../components/chat/MessageBubble";
import ExecutionTrace, {
  type ExecutionStep,
} from "../components/chat/ExecutionTrace";

interface Message {
  role: "user" | "assistant";
  content: string;
  execution_trace?: ExecutionStep[];
}

function Workspace() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversationId, setConversationId] = useState<string>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const message = input.trim();
    if (!message || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: message }]);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const data = await sendMessage(message, conversationId);

      setConversationId(data.conversation_id);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.response,
          execution_trace: data.execution_trace,
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#111110] text-white">
      <Sidebar />

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-white/[0.08] px-6">
          <div className="text-sm text-white/55">
            My Workspace <span className="mx-2 text-white/20">/</span>
            <span className="text-white">New task</span>
          </div>

          <span className="text-xs text-white/35">ORBIT AI</span>
        </header>

        <section className="flex flex-1 flex-col overflow-y-auto px-5">
          {messages.length === 0 ? (
            <div className="flex flex-1 items-center justify-center">
              <div className="w-full max-w-2xl">
                <div className="mb-9 text-center">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                    <Sparkles size={26} />
                  </div>

                  <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
                    What are we working on?
                  </h1>

                  <p className="mt-3 text-sm text-white/40">
                    Give ORBIT a task. Your AI agents will take it from here.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 py-10">
              {messages.map((message, index) => (
                <div key={index} className="space-y-2">
                  {message.role === "assistant" && message.execution_trace && (
                    <ExecutionTrace steps={message.execution_trace} />
                  )}

                  <MessageBubble
                    role={message.role}
                    content={message.content}
                  />
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-3 text-sm text-white/40">
                  <LoaderCircle size={17} className="animate-spin" />
                  ORBIT is thinking...
                </div>
              )}

              <div id="chat-bottom" />
            </div>
          )}
        </section>

        <div className="mx-auto w-full max-w-3xl px-5 pb-6">
          {error && <p className="mb-3 text-sm text-red-400">{error}</p>}

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/[0.12] bg-[#191919] p-4 shadow-2xl shadow-black/20"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  e.currentTarget.form?.requestSubmit();
                }
              }}
              placeholder="Describe what you want ORBIT to do..."
              rows={3}
              className="w-full resize-none bg-transparent text-sm text-white outline-none placeholder:text-white/30"
            />

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="rounded-lg p-2 text-white/40 hover:bg-white/[0.06] hover:text-white"
                >
                  <Paperclip size={18} />
                </button>

                <button
                  type="button"
                  className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/50 hover:bg-white/[0.06]"
                >
                  <Plus size={14} />
                  Add agent
                </button>
              </div>

              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-black transition hover:bg-white/80 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {loading ? (
                  <LoaderCircle size={18} className="animate-spin" />
                ) : (
                  <ArrowUp size={19} />
                )}
              </button>
            </div>
          </form>

          <p className="mt-3 text-center text-[11px] text-white/25">
            ORBIT can make mistakes. Review important actions.
          </p>
        </div>
      </main>
    </div>
  );
}

export default Workspace;
