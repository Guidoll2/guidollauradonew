import { GoogleGenerativeAI } from '@google/generative-ai';
import { chatHistoryLimit, chatMessageLimit, type ChatMessage } from '@/lib/service-chat';
import { assistantInstruction, guideAnswer } from '@/lib/service-knowledge';
import type { Language } from '@/lib/types';

function validMessages(value: unknown): value is ChatMessage[] {
  return Array.isArray(value) && value.length > 0 && value.length <= chatHistoryLimit
    && value.every((message) => message && (message.role === 'user' || message.role === 'assistant')
      && typeof message.content === 'string' && message.content.trim().length > 0
      && message.content.length <= chatMessageLimit)
    && value.at(-1)?.role === 'user';
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== 'object' || !('messages' in body) || !validMessages(body.messages)) {
    return Response.json({ error: 'Invalid conversation' }, { status: 400 });
  }

  const locale: Language = 'language' in body && (body.language === 'en' || body.language === 'ca')
    ? body.language : 'es';
  const messages = body.messages;
  const encoder = new TextEncoder();
  const disconnect = new AbortController();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (payload: string) => controller.enqueue(encoder.encode(`data: ${payload}\n\n`));
      const key = process.env.GOOGLE_AI_API_KEY || process.env.GEMINI_API_KEY;
      const signal = AbortSignal.any([request.signal, disconnect.signal, AbortSignal.timeout(22000)]);
      let answered = false;

      try {
        if (key) {
          const model = new GoogleGenerativeAI(key).getGenerativeModel({
            model: process.env.GOOGLE_AI_MODEL || 'gemini-3.5-flash-lite',
            systemInstruction: assistantInstruction(locale),
            generationConfig: { temperature: 0.35, maxOutputTokens: 1100 },
          });
          const response = await model.generateContentStream({
            contents: messages.map(({ role, content }) => ({
              role: role === 'user' ? 'user' : 'model',
              parts: [{ text: content }],
            })),
          }, { signal });

          for await (const chunk of response.stream) {
            if (request.signal.aborted || disconnect.signal.aborted) break;
            const text = chunk.text();
            if (!text) continue;
            answered = true;
            send(JSON.stringify({ text }));
          }
        }
      } catch {
        if (!request.signal.aborted && !disconnect.signal.aborted) {
          console.warn('Services assistant could not complete its Gemini reply.');
          if (answered) {
            send(JSON.stringify({ interrupted: true }));
          }
        }
      }

      if (disconnect.signal.aborted) return;
      if (!request.signal.aborted) {
        if (!answered) send(JSON.stringify({ text: guideAnswer(locale, messages), mode: 'guide' }));
        send('[DONE]');
      }
      controller.close();
    },
    cancel() {
      disconnect.abort();
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
