import type { DeepSeekChatRequest, DeepSeekChatResponse, ServiceResult } from './deepseekTypes';

const withTimeout = async <T>(promise: Promise<T>, timeoutMs: number): Promise<T> => {
  const timeout = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error('DeepSeek timeout exceeded')), timeoutMs);
  });
  return Promise.race([promise, timeout]);
};

export const deepseekClient = {
  async chatCompletion(request: DeepSeekChatRequest, retries = 1): Promise<ServiceResult<DeepSeekChatResponse>> {
    const baseUrl = import.meta.env.VITE_DEEPSEEK_BASE_URL ?? 'https://api.deepseek.com';
    const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;

    if (!apiKey) {
      return { ok: false, error: 'DeepSeek API key missing. Set VITE_DEEPSEEK_API_KEY.' };
    }

    for (let attempt = 0; attempt <= retries; attempt += 1) {
      try {
        const response = await withTimeout(
          fetch(`${baseUrl}/chat/completions`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify(request),
          }),
          20000
        );

        if (!response.ok) {
          throw new Error(`DeepSeek request failed: ${response.status}`);
        }

        const data = (await response.json()) as DeepSeekChatResponse;
        return { ok: true, data };
      } catch (error) {
        if (attempt === retries) {
          return { ok: false, error: error instanceof Error ? error.message : 'Unknown DeepSeek error' };
        }
      }
    }

    return { ok: false, error: 'Unexpected DeepSeek retry failure' };
  },
  parseStructuredJson<T>(raw: string): ServiceResult<T> {
    try {
      return { ok: true, data: JSON.parse(raw) as T };
    } catch {
      return { ok: false, error: 'Failed to parse structured JSON output from DeepSeek.' };
    }
  },
};
