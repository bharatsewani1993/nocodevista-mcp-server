# Contributing

Contributions to documentation, example static sites, agent skill snippets, and the thin stdio-to-HTTP bridge are welcome.

## Guidelines

1. **Keep the bridge thin:** `bin/cli.js` must remain zero-dependency Node.js (Node 18+) forwarding to `https://api.nocodevista.com/mcp`.
2. **Never commit secrets:** Do not include real `ncv_ak_...` keys, tokens, or private endpoints in commits or pull requests.
3. **Keep facts accurate:** Match the live discovery documents at `https://nocodevista.com/llms.txt` and `https://nocodevista.com/.well-known/mcp/server-card.json`.
4. **Neutral copy:** Do not reference competitor hosting brand names in documentation or examples.

## Local Testing

```bash
node bin/cli.js --help
```

Open an issue or pull request on [GitHub](https://github.com/bharatsewani1993/nocodevista-mcp-server).
