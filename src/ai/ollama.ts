// Ollama SDK client and availability checks

import { Ollama } from 'ollama';

const OLLAMA_HOST = process.env.OLLAMA_API_URL || 'http://localhost:11434';
export const DEFAULT_MODEL = process.env.OLLAMA_MODEL || 'llama3.2:3b';

function isLocalUrl(url: string): boolean {
  try {
    const h = new URL(url).hostname.toLowerCase();
    return h === 'localhost' || h === '127.0.0.1' ||
      h.startsWith('192.168.') || h.startsWith('10.') ||
      /^172\.(1[6-9]|2[0-9]|3[01])\./.test(h);
  } catch {
    return false;
  }
}

if (!isLocalUrl(OLLAMA_HOST)) {
  throw new Error(
    `OLLAMA_API_URL must point to a local instance (localhost or local network). ` +
    `Current: ${OLLAMA_HOST}. This tool only works with locally downloaded models.`
  );
}

export const client = new Ollama({ host: OLLAMA_HOST });

export async function isOllamaAvailable(model: string): Promise<{ available: boolean; error?: string }> {
  try {
    const list = await client.list();
    const names = list.models.map(m => m.name);
    const found = names.some(n => n === model || n.startsWith(model.split(':')[0]));

    if (!found) {
      const hint = names.length > 0
        ? `Available: ${names.slice(0, 5).join(', ')}. `
        : '';
      return { available: false, error: `Model "${model}" not found. ${hint}Download: ollama pull ${model}` };
    }

    return { available: true };
  } catch {
    return { available: false, error: `Cannot connect to Ollama at ${OLLAMA_HOST}. Run: ollama serve` };
  }
}
