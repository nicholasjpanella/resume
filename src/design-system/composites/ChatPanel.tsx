'use client';

import { ArrowUpRight, X } from 'lucide-react';
import { type Ref, useEffect, useRef } from 'react';
import { Text } from '../primitives/Text';
import { ChatBubble } from './ChatBubble';
import { ChatMarkdown } from './ChatMarkdown';
import { ChatInputBar } from './ChatInput';
import { glowFrameClasses, glowFrameInnerClasses } from '../utils/variants';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface ChatPanelProps {
  title: string;
  disclaimer: string;
  messages: ChatMessage[];
  starters: string[];
  input: string;
  isStreaming: boolean;
  rateLimitMessage?: string;
  placeholder: string;
  inputRef?: Ref<HTMLInputElement>;
  onInputChange: (value: string) => void;
  onSubmit: () => void;
  onStarterClick: (prompt: string) => void;
  onClose?: () => void;
}

export function ChatPanel({
  title,
  disclaimer,
  messages,
  starters,
  input,
  isStreaming,
  rateLimitMessage,
  placeholder,
  inputRef,
  onInputChange,
  onSubmit,
  onStarterClick,
  onClose,
}: ChatPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isStreaming]);

  return (
    <div className={glowFrameClasses}>
      <div className={glowFrameInnerClasses}>
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-4">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="flex size-9 items-center justify-center rounded-xl bg-linear-to-br from-cyan-400 to-violet-500 font-mono text-[13px] font-semibold text-[#04121a] shadow-[0_0_20px_-4px_rgba(34,211,238,0.6)]"
            >
              N
            </div>
            <div>
              <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-slate-50">{title}</h2>
              <p className="font-mono text-[11px] whitespace-nowrap text-slate-400">grounded in my resume</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Online
            </span>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close chat"
                className="-mr-1.5 flex size-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <X size={18} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div
          ref={scrollRef}
          className="h-[240px] space-y-4 overflow-y-auto px-5 py-5 sm:h-[260px]"
          role="log"
          aria-live="polite"
          aria-label="Chat messages"
        >
          {messages.map((message) => (
            <ChatBubble key={message.id} role={message.role === 'user' ? 'user' : 'assistant'}>
              {message.role === 'assistant' ? <ChatMarkdown content={message.text} /> : message.text}
            </ChatBubble>
          ))}
          {isStreaming && (
            <div className="inline-flex rounded-2xl rounded-bl-md border border-white/[0.08] bg-white/[0.04] px-4 py-3.5">
              <span className="sr-only">Assistant is typing</span>
              <div className="flex gap-1" aria-hidden="true">
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    className="size-2 rounded-full bg-cyan-400/60 motion-safe:animate-bounce"
                    style={{ animationDelay: `${d * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          )}
          {rateLimitMessage && (
            <Text variant="muted" className="text-center">
              {rateLimitMessage}
            </Text>
          )}
        </div>

        <ul aria-label="Suggested questions" className="flex flex-wrap gap-x-4 gap-y-1 px-5 pb-3">
          {starters.map((starter) => (
            <li key={starter}>
              <button
                type="button"
                onClick={() => onStarterClick(starter)}
                disabled={isStreaming}
                className="group inline-flex items-center gap-1 rounded py-1 text-left text-[13px] text-cyan-300 underline decoration-cyan-300/30 underline-offset-4 transition-colors enabled:hover:text-cyan-200 enabled:hover:decoration-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {starter}
                <ArrowUpRight size={13} aria-hidden="true" className="shrink-0 transition-transform group-enabled:group-hover:translate-x-0.5 group-enabled:group-hover:-translate-y-0.5" />
              </button>
            </li>
          ))}
        </ul>
        <ChatInputBar
          inputRef={inputRef}
          value={input}
          onChange={onInputChange}
          onSubmit={onSubmit}
          placeholder={placeholder}
          disabled={isStreaming}
        />
        <p className="px-5 pb-4 text-xs text-slate-400">{disclaimer}</p>
      </div>
    </div>
  );
}
