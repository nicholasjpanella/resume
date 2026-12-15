import { gateway } from 'ai';

// Auth is automatic: OIDC on Vercel, VERCEL_OIDC_TOKEN (from `vercel env pull`) or AI_GATEWAY_API_KEY locally.
export function getModel() {
  return gateway('anthropic/claude-haiku-5.5');
}

export const MAX_OUTPUT_TOKENS = 1024;
