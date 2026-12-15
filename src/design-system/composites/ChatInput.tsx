'use client';

import { ArrowUp } from 'lucide-react';
import { FormEvent, type Ref } from 'react';
import { Button } from '../primitives/Button';
import { Input } from '../primitives/Input';
import { chatInputBarClasses } from '../utils/variants';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  placeholder?: string;
  disabled?: boolean;
  inputRef?: Ref<HTMLInputElement>;
}

export function ChatInputBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Ask a question…',
  disabled = false,
  inputRef,
}: ChatInputProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className={chatInputBarClasses}>
      <Input
        ref={inputRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Chat message"
      />
      <Button variant="send" type="submit" disabled={disabled || !value.trim()} aria-label="Send message">
        <ArrowUp size={18} strokeWidth={2.4} />
      </Button>
    </form>
  );
}
