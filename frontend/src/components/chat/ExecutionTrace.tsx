import { CheckCircle2, XCircle, LoaderCircle, Terminal } from "lucide-react";

export interface ExecutionStep {
  tool: string;
  arguments?: string;
  status: "running" | "success" | "failed";
  result?: unknown;
  error?: string;
}

interface ExecutionTraceProps {
  steps: ExecutionStep[];
}

function ExecutionTrace({ steps }: ExecutionTraceProps) {
  if (!steps.length) return null;

  const completed = steps.every(
    (step) => step.status === "success"
  );

  return (
    <div className="mb-3 overflow-hidden rounded-xl border border-white/[0.09] bg-[#171717]">
      <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Terminal size={15} className="text-white/55" />
          ORBIT activity
        </div>

        <span className={`text-[11px] ${
          completed ? "text-emerald-400" : "text-white/40"
        }`}>
          {completed ? "Completed" : "In progress"}
        </span>
      </div>

      <div className="space-y-3 p-4">
        {steps.map((step, index) => (
          <div key={`${step.tool}-${index}`} className="flex gap-3">
            <div className="mt-0.5">
              {step.status === "success" ? (
                <CheckCircle2 size={16} className="text-emerald-400" />
              ) : step.status === "failed" ? (
                <XCircle size={16} className="text-red-400" />
              ) : (
                <LoaderCircle size={16} className="animate-spin text-white/50" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-white/85">
                {step.tool}
              </p>

              {step.arguments && (
                <p className="mt-1 break-all text-[11px] text-white/35">
                  Arguments: {step.arguments}
                </p>
              )}

              {step.status === "success" && step.result !== undefined && (
                <pre className="mt-2 overflow-x-auto rounded-lg bg-black/30 p-2 text-[11px] text-emerald-300">
                  {typeof step.result === "string"
                    ? step.result
                    : JSON.stringify(step.result, null, 2)}
                </pre>
              )}

              {step.status === "failed" && (
                <p className="mt-1 text-[11px] text-red-400">
                  {step.error || "Execution failed"}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExecutionTrace;