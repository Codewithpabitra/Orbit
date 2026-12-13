import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Bot, Copy } from "lucide-react";

interface MessageBubbleProps {
  role: "user" | "assistant";
  content: string;
}

function MessageBubble({ role, content }: MessageBubbleProps) {
  const isAssistant = role === "assistant";

  return (
    <div className={`flex gap-3 ${isAssistant ? "" : "justify-end"}`}>
      {isAssistant && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05]">
          <Bot size={16} />
        </div>
      )}

      <div
        className={`max-w-[85%] min-w-0 rounded-2xl px-4 py-3 text-sm leading-7 ${
          isAssistant
            ? "border border-white/[0.08] bg-[#191919] text-white/85"
            : "bg-white text-black"
        }`}
      >
        {isAssistant ? (
          <div className="max-w-none">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                pre({ children }) {
                  return (
                    <pre className="my-3 overflow-x-auto rounded-xl border border-white/10 bg-[#0c0c0c] p-4 text-xs leading-6">
                      {children}
                    </pre>
                  );
                },
                code({ className, children, ...props }) {
                  const isBlock = Boolean(className);

                  return (
                    <code
                      className={
                        isBlock
                          ? "font-mono text-violet-300"
                          : "rounded bg-white/10 px-1.5 py-0.5 font-mono text-violet-300"
                      }
                      {...props}
                    >
                      {children}
                    </code>
                  );
                },
                p({ children }) {
                  return <p className="my-2">{children}</p>;
                },
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
        ) : (
          content
        )}
      </div>
    </div>
  );
}

export default MessageBubble;