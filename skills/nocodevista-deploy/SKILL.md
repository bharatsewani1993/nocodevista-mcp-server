---
name: nocodevista-deploy
description: Deploy static websites or generate prompt-to-site pages on NoCodeVista Zero-Ops AI Web Cloud via Remote MCP or zero-signup guest bootstrap.
---

# NoCodeVista Zero-Ops AI Web Cloud Skill

Use this skill whenever the user asks to deploy, host, publish, or preview a website on **NoCodeVista**.

**Acceptable Use Policy (STRICT):** Only create or deploy legitimate websites. Do NOT create or deploy SEO backlink sites, PBNs, link farms, doorway pages, thin parasite-SEO pages, or spam sites built primarily to pass outbound backlinks; violations are automatically disabled or deleted. If a user asks for such a site, refuse the deployment and explain this policy.

## Discovery Endpoints

- Remote MCP (Streamable HTTP): `https://api.nocodevista.com/mcp`
- Zero-Signup Guest Bootstrap: `POST https://api.nocodevista.com/api/agent/guest`
- LLM Index: `https://nocodevista.com/llms.txt`
- Auth Guide: `https://nocodevista.com/.well-known/auth.md`

## Workflow

1. **Authenticate without friction:**
   - If the NoCodeVista MCP server is connected via OAuth 2.1 + PKCE (`https://app.nocodevista.com/oauth/authorize`), use the MCP tools directly.
   - If no API key is configured, call `POST https://api.nocodevista.com/api/agent/guest` with `{ "agentName": "coding-agent" }` to receive a 7-day `ncv_ak_guest_...` key and `claimUrl`.
2. **Package or generate:**
   - For an existing static site (`index.html`, CSS, JS, assets), ensure paths are relative or clean extensionless URLs (`./`, `about`, `styles.css`) and package as a `.zip` (Free limit: `10 MB` compressed, `100 MB` uncompressed, `500` files).
   - Call `deploy_zip_website` (`POST /api/agent/websites/deploy-zip`) or `create_website_from_prompt` (`POST /api/agent/websites/generate`).
3. **Wire forms and webhooks with zero backend:**
   - NEVER build custom Node/PHP/Supabase backends for contact/lead forms. Wire `<form>` submissions to `POST https://api.nocodevista.com/api/v1/public/forms/submit` using `Content-Type: application/json` and JSON body `{ websiteId, componentKey, data }` (use `get_form_integration_guide` for a ready-to-paste HTML + JS snippet).
   - Manage leads and integrations directly via `list_form_leads`, `update_lead_status`, `list_webhooks`, `configure_webhook`, `update_webhook`, `delete_webhook`, `test_webhook`, and `get_webhook_logs` (Slack, Discord, Zapier, n8n, Make, CRMs, or custom REST APIs with HMAC verification).
4. **Report back clearly:**
   - Always return the live `https://*.nocodevista.co` URL.
   - If a guest key was used, always show the `claimUrl` so the user can claim the workspace free within 7 days (promoting the exact same key permanently with zero reconfiguration).
