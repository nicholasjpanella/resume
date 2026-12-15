'use client';

import { forwardRef, useImperativeHandle, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport, type UIMessage } from 'ai';
import { Sparkles } from 'lucide-react';
import {
  ASSISTANT_GREETING,
  RATE_LIMIT_MESSAGE,
  SITE_COPY,
  STARTER_PROMPTS,
} from '@/lib/resume/data';
import { ChatPanel, SectionHeader, Text, type ChatMessage } from '@/design-system';
import { trackEvent } from '@/lib/analytics';

export interface AssistantSectionHandle {
  ask: (text: string) => void;
}

const transport = new DefaultChatTransport({
  api: '/api/chat',
  // 20 = MAX_MESSAGES in app/schemas.ts; importing it would ship zod to the browser.
  prepareSendMessagesRequest: ({ messages }) => ({
    body: { messages: messages.slice(-20) },
  }),
});

function getTextFromParts(message: UIMessage) {
  return message.parts
    .map((part) => (part.type === 'text' ? part.text : ''))
    .join('');
}

export const AssistantSection = forwardRef<AssistantSectionHandle>(
  function AssistantSection(_, ref) {
    const [input, setInput] = useState('');
    const [errorMessage, setErrorMessage] = useState<string | undefined>();

    const { messages, sendMessage, status } = useChat<UIMessage>({
      messages: [
        {
          id: 'welcome',
          role: 'assistant',
          parts: [{ type: 'text', text: ASSISTANT_GREETING }],
        },
      ],
      transport,
      onError: (error) => {
        // The route answers 429 with the body "rate_limited", which the transport uses as the message.
        if (error.message === 'rate_limited') {
          setErrorMessage(RATE_LIMIT_MESSAGE);
          trackEvent('chat_rate_limited');
          return;
        }
        setErrorMessage(SITE_COPY.chat.genericError);
        trackEvent('chat_error');
      },
    });

    const uiMessages: ChatMessage[] = messages.map((message) => ({
      id: message.id,
      role: message.role === 'user' ? 'user' : 'assistant',
      text: getTextFromParts(message),
    }));

    const isStreaming = status === 'streaming' || status === 'submitted';

    const send = (text: string, analyticsEvent: 'chat_message_sent' | 'chat_starter_clicked') => {
      const trimmed = text.trim();
      if (!trimmed || isStreaming) return;

      setErrorMessage(undefined);
      trackEvent(analyticsEvent);
      sendMessage({ text: trimmed });
      setInput('');
    };

    useImperativeHandle(ref, () => ({
      ask: (text: string) => send(text, 'chat_message_sent'),
    }));

    return (
      <section id="assistant" className="mb-20 scroll-mt-6">
        <SectionHeader icon={Sparkles} title={SITE_COPY.sections.assistant.title} />
        <Text variant="muted" className="mb-5 max-w-2xl">
          {SITE_COPY.sections.assistant.disclaimer}
        </Text>
        <ChatPanel
          messages={uiMessages}
          starters={[...STARTER_PROMPTS]}
          input={input}
          isStreaming={isStreaming}
          rateLimitMessage={errorMessage}
          placeholder={SITE_COPY.chat.placeholder}
          onInputChange={setInput}
          onSubmit={() => send(input, 'chat_message_sent')}
          onStarterClick={(prompt) => send(prompt, 'chat_starter_clicked')}
        />
      </section>
    );
  },
);
