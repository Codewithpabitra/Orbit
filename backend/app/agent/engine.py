import json

from groq import AsyncGroq

from app.agent.tools.registry import TOOLS, execute_tool
from app.core.config import settings


MAX_ITERATIONS = 5


async def run_agent(messages: list[dict[str, str]]) -> dict:
    if not settings.GROQ_API_KEY:
        raise RuntimeError("GROQ_API_KEY is not configured")

    conversation = [
        {
            "role": "system",
            "content": (
                "You are ORBIT, an autonomous AI agent. "
                "You have access to tools that can perform real actions. "
                "Use the calculator tool for mathematical calculations. "
                "Use get_current_time when the user asks about the current time or date. "
                "Never invent tool results. "
                "Always use the appropriate tool when accurate external execution is needed. "
                "Explain your final result clearly."
            ),
        },
        *messages,
    ]

    execution_trace = []

    async with AsyncGroq(
        api_key=settings.GROQ_API_KEY
    ) as client:

        for _ in range(MAX_ITERATIONS):
            completion = await client.chat.completions.create(
                model=settings.GROQ_MODEL,
                messages=conversation,
                tools=TOOLS,
                tool_choice="auto",
            )

            assistant_message = completion.choices[0].message

            # No tool requested: return final answer
            if not assistant_message.tool_calls:
                return {
                    "response": assistant_message.content or "",
                    "execution_trace": execution_trace,
                }

            # Preserve the assistant's tool-call message
            conversation.append(
                assistant_message.model_dump(exclude_none=True)
            )

            # Execute requested tools
            for tool_call in assistant_message.tool_calls:
                tool_name = tool_call.function.name

                trace = {
                    "tool": tool_name,
                    "arguments": tool_call.function.arguments,
                    "status": "running",
                }

                try:
                    arguments = json.loads(
                        tool_call.function.arguments
                    )

                    result = execute_tool(tool_name, arguments)

                    trace["status"] = "success"
                    trace["result"] = result

                    tool_result = {
                        "success": True,
                        "result": result,
                    }

                except (ValueError, KeyError, TypeError) as error:
                    trace["status"] = "failed"
                    trace["error"] = str(error)

                    tool_result = {
                        "success": False,
                        "error": str(error),
                    }

                execution_trace.append(trace)

                conversation.append({
                    "role": "tool",
                    "tool_call_id": tool_call.id,
                    "content": json.dumps(tool_result),
                })

    return {
        "response": "I reached the maximum number of tool execution steps.",
        "execution_trace": execution_trace,
    }
