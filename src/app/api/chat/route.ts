/**
 * API route: your server talks to Anthropic here.
 *
 * Why a route? Your API key stays on the server (in .env). The browser only calls
 * /api/chat — it never sees the secret. That is the standard pattern for AI web apps.
 *
 * This handler accepts the full conversation, attaches your system prompt, streams
 * Claude's reply back as plain text chunks (so the UI can show words as they arrive).
 */

import Anthropic from "@anthropic-ai/sdk";

/** Used when SYSTEM_PROMPT is not set in .env — workshop participants usually paste a prompt from README.md ideas */
const DEFAULT_SYSTEM_PROMPT =
  "You are a friendly, concise helper for a beginner building an AI chat app. Keep answers short unless the user asks for detail.";

export async function POST(request: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        error:
          "Missing ANTHROPIC_API_KEY. Copy .env.example to .env and paste your key from console.anthropic.com.",
      },
      { status: 500 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be JSON." }, { status: 400 });
  }

  const rawMessages = (body as { messages?: unknown }).messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return Response.json(
      { error: "Expected a non-empty `messages` array: { role, content }[]" },
      { status: 400 },
    );
  }

  // Normalize to what Anthropic expects: only user/assistant string content
  const messages: Anthropic.MessageParam[] = [];
  for (const item of rawMessages) {
    if (!item || typeof item !== "object") continue;
    const role = (item as { role?: string }).role;
    const content = (item as { content?: unknown }).content;
    if ((role === "user" || role === "assistant") && typeof content === "string") {
      messages.push({ role, content });
    }
  }

  if (messages.length === 0) {
    return Response.json(
      { error: "No valid messages. Each item needs role 'user' or 'assistant' and string content." },
      { status: 400 },
    );
  }

  if (messages[messages.length - 1].role !== "user") {
    return Response.json(
      { error: "The last message must be from the user (Claude always replies to a user turn)." },
      { status: 400 },
    );
  }

  const client = new Anthropic({ apiKey });
  const model =
    process.env.ANTHROPIC_MODEL?.trim() || "claude-3-5-haiku-20241022";
  const system = process.env.SYSTEM_PROMPT?.trim() || DEFAULT_SYSTEM_PROMPT;

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const messageStream = client.messages.stream({
          model,
          max_tokens: 2048,
          system,
          messages,
        });

        for await (const event of messageStream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        controller.close();
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Unknown error calling Anthropic.";
        controller.enqueue(encoder.encode(`\n\n[Error] ${msg}`));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
