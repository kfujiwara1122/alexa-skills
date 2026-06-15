import { HandlerInput, RequestHandler } from 'ask-sdk-core';
import { IntentRequest } from 'ask-sdk-model';
import { ask, Message } from '../ai/router';

const MAX_HISTORY_TURNS = 5;

export const QueryIntentHandler: RequestHandler = {
  canHandle(input: HandlerInput) {
    const request = input.requestEnvelope.request;
    return request.type === 'IntentRequest' && request.intent.name === 'QueryIntent';
  },
  async handle(input: HandlerInput) {
    const request = input.requestEnvelope.request as IntentRequest;
    const userQuery = request.intent.slots?.query?.value;

    if (!userQuery) {
      return input.responseBuilder
        .speak('質問が聞き取れませんでした。もう一度お願いします。')
        .reprompt('ご質問をどうぞ。')
        .getResponse();
    }

    const attrs = input.attributesManager.getSessionAttributes();
    const history: Message[] = attrs.history ?? [];

    let aiResponse: string;
    try {
      aiResponse = await ask(history, userQuery);
    } catch (err) {
      console.error('AI API error:', err);
      return input.responseBuilder
        .speak('申し訳ありません、AIとの通信でエラーが発生しました。もう一度お試しください。')
        .reprompt('ご質問をどうぞ。')
        .getResponse();
    }

    const updatedHistory: Message[] = [
      ...history,
      { role: 'user' as const, content: userQuery },
      { role: 'assistant' as const, content: aiResponse },
    ].slice(-MAX_HISTORY_TURNS * 2);

    input.attributesManager.setSessionAttributes({ ...attrs, history: updatedHistory });

    return input.responseBuilder
      .speak(aiResponse)
      .reprompt('他にご質問はありますか？')
      .getResponse();
  },
};
