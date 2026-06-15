import { HandlerInput, RequestHandler } from 'ask-sdk-core';
import { isLaunchRequest } from '../util';

export const LaunchHandler: RequestHandler = {
  canHandle(input: HandlerInput) {
    return isLaunchRequest(input);
  },
  handle(input: HandlerInput) {
    const speech = 'AIアシスタントへようこそ。何でも聞いてください。';
    return input.responseBuilder
      .speak(speech)
      .reprompt('ご質問をどうぞ。')
      .getResponse();
  },
};
