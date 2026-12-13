import asyncio

from app.agent.engine import run_agent


async def main():
    result = await run_agent([
        {
            "role": "user",
            "content": "Use the calculator tool to calculate 2 + 2. Do not answer without calling it.",
        }
    ])

    print("\nORBIT RESPONSE:")
    print(result["response"])

    print("\nEXECUTION TRACE:")

    for trace in result["execution_trace"]:
        print(f"Tool: {trace['tool']}")
        print(f"Arguments: {trace['arguments']}")
        print(f"Status: {trace['status']}")
        print(f"Result: {trace.get('result')}")
        print("-" * 30)


if __name__ == "__main__":
    asyncio.run(main())