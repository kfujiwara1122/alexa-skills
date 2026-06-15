import { SkillBuilders } from 'ask-sdk-core';
import { LaunchHandler } from './handlers/LaunchHandler';
import { QueryIntentHandler } from './handlers/QueryIntentHandler';
import { SessionEndedHandler } from './handlers/SessionEndedHandler';

const skill = SkillBuilders.custom()
  .addRequestHandlers(
    LaunchHandler,
    QueryIntentHandler,
    SessionEndedHandler,
  )
  .create();

export const handler = async (event: unknown, context: unknown) => {
  return skill.invoke(event as Parameters<typeof skill.invoke>[0], context as Parameters<typeof skill.invoke>[1]);
};
