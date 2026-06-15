import { HandlerInput } from 'ask-sdk-core';

export function isLaunchRequest(input: HandlerInput): boolean {
  return input.requestEnvelope.request.type === 'LaunchRequest';
}
