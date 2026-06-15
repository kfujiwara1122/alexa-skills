import type { Message } from './anthropic';
import { askClaude } from './anthropic';
import { askOpenAI } from './openai';

export type { Message };

const DEFAULT_AI = process.env.DEFAULT_AI ?? 'claude';

export async function ask(history: Message[], userQuery: string): Promise<string> {
  return DEFAULT_AI === 'openai' ? askOpenAI(history, userQuery) : askClaude(history, userQuery);
}
