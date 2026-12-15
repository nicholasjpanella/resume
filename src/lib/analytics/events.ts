export type AnalyticsEvent =
  | 'chat_message_sent'
  | 'chat_starter_clicked'
  | 'project_ask_ai'
  | 'contact_email_click'
  | 'contact_linkedin_click'
  | 'nav_github_click'
  | 'nav_linkedin_click'
  | 'nav_email_click'
  | 'chat_error'
  | 'chat_rate_limited'
  | 'chat_response_success'
  | 'chat_response_failed';

export type AnalyticsEventProperties = {
  chat_response_failed: { error: string };
};

export type AnalyticsProperties<E extends AnalyticsEvent> = E extends keyof AnalyticsEventProperties
  ? AnalyticsEventProperties[E]
  : Record<string, never>;
