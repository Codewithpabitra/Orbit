from groq import AsyncGroq

from app.core.config import settings


async def generate_response(message: str) -> str:
    if not settings.GROQ_API_KEY:
        raise RuntimeError("GROQ_API_KEY is not configured")

    async with AsyncGroq(
        api_key=settings.GROQ_API_KEY
    ) as client:

        completion = await client.chat.completions.create(
            model=settings.GROQ_MODEL,
            messages=[
                {
                    "role": "system",
                    "content": "You are ORBIT, a helpful AI assistant.",
                },
                {
                    "role": "user",
                    "content": message,
                },
            ],
        )

    return completion.choices[0].message.content or ""
