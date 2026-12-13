const API_BASE_URL = "http://localhost:8000/api/v1";

export interface ChatResponse {
  conversation_id: string;
  response: string;
  execution_trace: {
    tool: string;
    arguments?: string;
    status: "running" | "success" | "failed";
    result?: unknown;
    error?: string;
  }[];
}

export async function sendMessage(
  message: string,
  conversationId?: string
): Promise<ChatResponse> {
  const response = await fetch(`${API_BASE_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
      conversation_id: conversationId ?? null,
    }),
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}