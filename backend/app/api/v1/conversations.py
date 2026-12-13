from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.models.conversation import Conversation
from app.models.message import Message

router = APIRouter(
    prefix="/conversations",
    tags=["Conversations"],
)


@router.get("")
async def list_conversations(
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Conversation).order_by(
            Conversation.updated_at.desc()
        )
    )

    conversations = result.scalars().all()

    return conversations



@router.get("/{conversation_id}")
async def get_conversation(
    conversation_id: str,
    db: AsyncSession = Depends(get_db),
):
    conversation = await db.get(
        Conversation,
        conversation_id,
    )

    if conversation is None:
        raise HTTPException(
            status_code=404,
            detail="Conversation not found",
        )

    result = await db.execute(
        select(Message)
        .where(Message.conversation_id == conversation_id)
        .order_by(Message.created_at.asc())
    )

    messages = result.scalars().all()

    return {
        "conversation": conversation,
        "messages": messages,
    }


@router.delete("/{conversation_id}")
async def delete_conversation(
    conversation_id: str,
    db: AsyncSession = Depends(get_db),
):
    conversation = await db.get(
        Conversation,
        conversation_id,
    )

    if conversation is None:
        raise HTTPException(
            status_code=404,
            detail="Conversation not found",
        )

    # Delete associated messages first
    await db.execute(
        delete(Message).where(
            Message.conversation_id == conversation_id
        )
    )

    # Delete the conversation
    await db.delete(conversation)

    await db.commit()

    return {
        "success": True,
        "message": "Conversation deleted successfully.",
    }