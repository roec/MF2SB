export interface DeepSeekMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface DeepSeekChatRequest {
  model: string;
  messages: DeepSeekMessage[];
  temperature?: number;
  response_format?: { type: 'text' | 'json_object' };
}

export interface DeepSeekChatResponse {
  id: string;
  choices: Array<{ message: DeepSeekMessage; finish_reason: string }>;
  usage?: { prompt_tokens: number; completion_tokens: number; total_tokens: number };
}

export interface ServiceResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
}
