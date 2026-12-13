import asyncio

from app.services.llm import generate_response


async def main():
    response = await generate_response(
        "Introduce yourself and explain what ORBIT is."
    )

    print("\nORBIT RESPONSE:")
    print(response)


if __name__ == "__main__":
    asyncio.run(main())