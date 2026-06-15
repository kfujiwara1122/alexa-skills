import OpenAI from 'openai';
import { getSecrets } from '../secrets';
import type { Message } from './anthropic';

export async function askOpenAI(history: Message[], userQuery: string): Promise<string> {
  const secrets = await getSecrets();
  const client = new OpenAI({ apiKey: secrets.openai_api_key });

  const messages: OpenAI.ChatCompletionMessageParam[] = [
    {
      role: 'system',
      content: 'あなたは親切なアシスタントです。Alexaを通じて音声で回答するため、簡潔で聞き取りやすい日本語で答えてください。箇条書きや記号は使わず、自然な話し言葉で回答してください。',
    },
    ...history.map((m) => ({ role: m.role, content: m.content } as OpenAI.ChatCompletionMessageParam)),
    { role: 'user', content: userQuery },
  ];

  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages,
    max_tokens: 1024,
  });

  const text = response.choices[0]?.message?.content;
  if (!text) throw new Error('Empty response from OpenAI');
  return text;
}
