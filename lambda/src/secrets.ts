import { SecretsManagerClient, GetSecretValueCommand } from '@aws-sdk/client-secrets-manager';

interface AISecrets {
  openai_api_key: string;
  anthropic_api_key: string;
}

let cachedSecrets: AISecrets | null = null;

export async function getSecrets(): Promise<AISecrets> {
  if (cachedSecrets) return cachedSecrets;

  const secretName = process.env.SECRET_NAME ?? 'alexa-ai-keys';
  const client = new SecretsManagerClient({});

  const response = await client.send(new GetSecretValueCommand({ SecretId: secretName }));
  if (!response.SecretString) throw new Error('Secret value is empty');

  cachedSecrets = JSON.parse(response.SecretString) as AISecrets;
  return cachedSecrets;
}
