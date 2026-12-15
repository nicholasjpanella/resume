import { convertToModelMessages, streamText, type UIMessage } from 'ai';
import { getModel, MAX_OUTPUT_TOKENS } from '@/lib/ai/provider';
import { trackServerEvent } from '@/lib/analytics-server';
import { buildSystemPrompt } from '@/lib/resume/prompt';
import { checkChatRateLimit } from '@/lib/rate-limit';
import { chatInputSchema } from '@/app/schemas';

export async function POST(req: Request) {
  const parsed = chatInputSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    await trackServerEvent('chat_response_failed', { error: 'validation' });
    return new Response('validation', { status: 400 });
  }

  const { rateLimited } = await checkChatRateLimit(req.headers);
  if (rateLimited) {
    await trackServerEvent('chat_response_failed', { error: 'rate_limited' });
    return new Response('rate_limited', { status: 429 });
  }

  const result = streamText({
    model: getModel(),
    system: buildSystemPrompt(),
    messages: await convertToModelMessages(parsed.data.messages as UIMessage[]),
    maxOutputTokens: MAX_OUTPUT_TOKENS,
    onFinish: () => trackServerEvent('chat_response_success'),
    onError: () => trackServerEvent('chat_response_failed', { error: 'chat_failed' }),
  });

  return result.toUIMessageStreamResponse();
}
