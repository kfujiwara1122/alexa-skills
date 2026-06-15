import { HandlerInput, RequestHandler } from 'ask-sdk-core';

export const SessionEndedHandler: RequestHandler = {
  canHandle(input: HandlerInput) {
    return input.requestEnvelope.request.type === 'SessionEndedRequest';
  },
  handle(input: HandlerInput) {
    console.log('Session ended:', JSON.stringify(input.requestEnvelope.request));
    return input.responseBuilder.getResponse();
  },
};
