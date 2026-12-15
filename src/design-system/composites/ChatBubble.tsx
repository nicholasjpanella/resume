import type { ReactNode } from 'react';
import { chatBubbleVariants, type ChatBubbleRole } from '../utils/variants';
import { cn } from '../utils/cn';

interface ChatBubbleProps {
  role: ChatBubbleRole;
  children: ReactNode;
}

export function ChatBubble({ role, children }: ChatBubbleProps) {
  return (
    <div className={cn('flex', role === 'user' && 'justify-end')}>
      <div className={chatBubbleVariants[role]}>{children}</div>
    </div>
  );
}
