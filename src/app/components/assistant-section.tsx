'use client';

import { type ComponentProps, type Ref, useEffect, useRef, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport, type UIMessage } from 'ai';
import {
  ASSISTANT_GREETING,
  RATE_LIMIT_MESSAGE,
  SITE_COPY,
  STARTER_PROMPTS,
} from '@/lib/resume/data';
import { ChatPanel, type ChatMessage } from '@/design-system';
import { trackEvent } from '@/lib/analytics';

type ChatState = Omit<ComponentProps<typeof ChatPanel>, 'inputRef' | 'onClose'>;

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

// One conversation shared by the hero chat and the ⌘K popup.
export function useAssistant() {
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

  const chat: ChatState = {
    title: SITE_COPY.sections.assistant.title,
    disclaimer: SITE_COPY.sections.assistant.disclaimer,
    messages: uiMessages,
    starters: [...STARTER_PROMPTS],
    input,
    isStreaming,
    rateLimitMessage: errorMessage,
    placeholder: SITE_COPY.chat.placeholder,
    onInputChange: setInput,
    onSubmit: () => send(input, 'chat_message_sent'),
    onStarterClick: (prompt) => send(prompt, 'chat_starter_clicked'),
  };

  return { chat, ask: (text: string) => send(text, 'chat_message_sent') };
}

interface AssistantSectionProps {
  chat: ChatState;
  inputRef: Ref<HTMLInputElement>;
}

export function AssistantSection({ chat, inputRef }: AssistantSectionProps) {
  return (
    <section id="assistant" aria-label={chat.title} className="scroll-mt-28">
      <ChatPanel {...chat} inputRef={inputRef} />
    </section>
  );
}

interface AssistantDialogProps {
  chat: ChatState;
  open: boolean;
  onClose: () => void;
}

export function AssistantDialog({ chat, open, onClose }: AssistantDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={chat.title}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto w-[min(560px,calc(100%-2rem))] overflow-visible bg-transparent p-0 text-slate-200 backdrop:bg-slate-950/70 backdrop:backdrop-blur-sm open:motion-safe:animate-[dialog-in_200ms_cubic-bezier(0.16,1,0.3,1)]"
    >
      {/* Mounted only while open so the page never has two live chat logs. */}
      {open && (
        <ChatPanel
          {...chat}
          inputRef={inputRef}
          onClose={onClose}
        />
      )}
    </dialog>
  );
}
