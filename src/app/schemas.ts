import { z } from 'zod';

export const MAX_MESSAGES = 20;
const MAX_QUESTION_CHARS = 4000;
// ~15k tokens: room for 20 full replies, small enough that abuse stays cheap.
const MAX_TOTAL_CHARS = 60_000;

const messagePartSchema = z.object({
  type: z.string(),
  text: z.string().optional(),
});

const uiMessageSchema = z.object({
  id: z.string(),
  role: z.enum(['user', 'assistant']),
  parts: z.array(messagePartSchema).min(1).max(10),
});

type ChatMessageInput = z.infer<typeof uiMessageSchema>;

const textOf = (message: ChatMessageInput) =>
  message.parts.map((part) => part.text ?? '').join('');

export const chatInputSchema = z.object({
  messages: z
    .array(uiMessageSchema)
    .min(1)
    .max(MAX_MESSAGES)
    .refine((messages) => messages.at(-1)?.role === 'user', 'last message must be from the user')
    .refine((messages) => textOf(messages.at(-1)!).length <= MAX_QUESTION_CHARS, 'question too long')
    .refine(
      (messages) => messages.reduce((sum, m) => sum + textOf(m).length, 0) <= MAX_TOTAL_CHARS,
      'conversation too long',
    ),
});
