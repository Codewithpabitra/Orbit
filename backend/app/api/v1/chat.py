from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.models.conversation import Conversation
from app.models.message import Message
from app.schemas.chat import ChatRequest, ChatResponse
from app.agent.engine import run_agent

router = APIRouter(prefix="/chat", tags=["Chat"])


@router.post("", response_model=ChatResponse)
async def chat(
    request: ChatRequest,
    db: AsyncSession = Depends(get_db),
):
    # 1. Find or create conversation
    if request.conversation_id:
        conversation = await db.get(
            Conversation,
            request.conversation_id,
        )

        if conversation is None:
            raise HTTPException(
                status_code=404,
                detail="Conversation not found",
            )
    else:
        conversation = Conversation()
        db.add(conversation)
        await db.flush()

    # 2. Load the latest 20 messages
    result = await db.execute(
        select(Message)
        .where(Message.conversation_id == conversation.id)
        .order_by(Message.created_at.desc())
        .limit(20)
    )

    previous_messages = list(result.scalars().all())
    previous_messages.reverse()

    # 3. Convert database records into LLM messages
    messages = [
        {
            "role": message.role,
            "content": message.content,
        }
        for message in previous_messages
    ]

    # 4. Add the current user message
    messages.append({
        "role": "user",
        "content": request.message,
    })

    # 5. Generate context-aware response
    agent_result = await run_agent(messages)

    response = agent_result["response"]
    execution_trace = agent_result["execution_trace"]

    # 6. Save both messages
    db.add_all([
        Message(
            conversation_id=conversation.id,
            role="user",
            content=request.message,
        ),
        Message(
            conversation_id=conversation.id,
            role="assistant",
            content=response,
        ),
    ])

    # 7. Update conversation timestamp
    conversation.updated_at = datetime.now(timezone.utc)

    await db.commit()

    return ChatResponse(
        conversation_id=conversation.id,
        response=response,
        execution_trace=execution_trace,
    )