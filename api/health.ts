import type { IncomingMessage, ServerResponse } from 'node:http';
import { getConfiguredApiKey } from '../server/aiDescribeDish.ts';

export default function handler(
  req: IncomingMessage,
  res: ServerResponse
): void {
  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Método não permitido.' }));
    return;
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(
    JSON.stringify({
      ok: true,
      aiConfigured: Boolean(getConfiguredApiKey()),
    })
  );
}
