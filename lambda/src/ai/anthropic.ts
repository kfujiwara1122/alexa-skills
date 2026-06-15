import Anthropic from '@anthropic-ai/sdk';
import { getSecrets } from '../secrets';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export async function askClaude(history: Message[], userQuery: string): Promise<string> {
  const secrets = await getSecrets();
  const client = new Anthropic({ apiKey: secrets.anthropic_api_key });

  const messages: Anthropic.MessageParam[] = [
    ...history.map((m) => ({ role: m.role, content: m.content })),
    { role: 'user', content: userQuery },
  ];

  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    system: 'あなたは親切なアシスタントです。Alexaを通じて音声で回答するため、簡潔で聞き取りやすい日本語で答えてください。箇条書きや記号は使わず、自然な話し言葉で回答してください。',
    messages,
  });

  const block = response.content[0];
  if (block.type !== 'text') throw new Error('Unexpected response type from Claude');
  return block.text;
}
