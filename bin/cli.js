#!/usr/bin/env node

import { createInterface } from 'node:readline';

const MCP_ENDPOINT = process.env.NOCODEVISTA_MCP_URL || 'https://api.nocodevista.com/mcp';
const GUEST_BOOTSTRAP_URL = 'https://api.nocodevista.com/api/agent/guest';

if (process.argv.includes('--help') || process.argv.includes('-h')) {
  process.stderr.write(
    [
      'NoCodeVista Zero-Ops AI Web Cloud MCP Bridge (@nocodevista/mcp)',
      '',
      'Usage:',
      '  npx -y @nocodevista/mcp',
      '',
      'Environment variables:',
      '  NOCODEVISTA_API_KEY   Optional permanent or guest API key (ncv_ak_...).',
      '                        If omitted, a free 7-day guest key is created automatically.',
      '  NOCODEVISTA_MCP_URL   Optional override for the remote MCP endpoint.',
      '',
      'Docs: https://nocodevista.com/ai-web-cloud',
      ''
    ].join('\n')
  );
  process.exit(0);
}

let activeApiKey = (process.env.NOCODEVISTA_API_KEY || '').trim();
let sessionId = null;
let bootstrapPromise = null;

const ensureApiKey = async () => {
  if (activeApiKey) {
    return activeApiKey;
  }
  if (!bootstrapPromise) {
    bootstrapPromise = (async () => {
      const response = await fetch(GUEST_BOOTSTRAP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agentName: 'nocodevista-mcp-cli' })
      });
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Guest bootstrap failed (${response.status}): ${errorText}`);
      }
      const payload = await response.json();
      const data = payload?.data || payload;
      const key = data?.apiKey || data?.key;
      const claimUrl = data?.claimUrl;
      if (!key) {
        throw new Error('Guest bootstrap response did not include an API key.');
      }
      activeApiKey = key;
      process.stderr.write(
        `[nocodevista-mcp] Bootstrapped free 7-day guest workspace.\n`
      );
      if (claimUrl) {
        process.stderr.write(
          `[nocodevista-mcp] Claim free permanently within 7 days: ${claimUrl}\n`
        );
      }
      return activeApiKey;
    })();
  }
  return bootstrapPromise;
};

const writeJsonRpcError = (id, code, message) => {
  if (id === undefined || id === null) {
    return;
  }
  process.stdout.write(
    `${JSON.stringify({
      jsonrpc: '2.0',
      id,
      error: { code, message }
    })}\n`
  );
};

const forwardMessage = async (rawLine) => {
  const trimmed = rawLine.trim();
  if (!trimmed) {
    return;
  }

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    writeJsonRpcError(null, -32700, 'Parse error');
    return;
  }

  try {
    const apiKey = await ensureApiKey();
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      Authorization: `Bearer ${apiKey}`
    };
    if (sessionId) {
      headers['mcp-session-id'] = sessionId;
    }

    const response = await fetch(MCP_ENDPOINT, {
      method: 'POST',
      headers,
      body: trimmed
    });

    const returnedSessionId = response.headers.get('mcp-session-id');
    if (returnedSessionId) {
      sessionId = returnedSessionId;
    }

    if (response.status === 202 || response.status === 204) {
      return;
    }

    if (!response.ok) {
      const errorBody = await response.text();
      writeJsonRpcError(
        parsed?.id,
        -32000,
        `Remote MCP error (${response.status}): ${errorBody}`
      );
      return;
    }

    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('text/event-stream')) {
      const sseText = await response.text();
      const lines = sseText.split(/\r?\n/);
      for (const line of lines) {
        if (line.startsWith('data:')) {
          const dataPart = line.slice(5).trim();
          if (dataPart && dataPart !== '[DONE]') {
            process.stdout.write(`${dataPart}\n`);
          }
        }
      }
      return;
    }

    const jsonText = await response.text();
    if (jsonText.trim()) {
      process.stdout.write(`${jsonText.trim()}\n`);
    }
  } catch (err) {
    writeJsonRpcError(parsed?.id, -32603, err?.message || 'Internal bridge error');
  }
};

const rl = createInterface({
  input: process.stdin,
  crlfDelay: Infinity
});

rl.on('line', (line) => {
  void forwardMessage(line);
});
