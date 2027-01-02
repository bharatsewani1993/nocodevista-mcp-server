# NoCodeVista Zero-Ops AI Web Cloud (Remote MCP Server)

[![MCP Registry](https://img.shields.io/badge/MCP_Registry-com.nocodevista-0f766e)](https://registry.modelcontextprotocol.io/v0/servers?search=nocodevista)
[![npm](https://img.shields.io/npm/v/@nocodevista/mcp)](https://www.npmjs.com/package/@nocodevista/mcp)
[![Glama MCP](https://img.shields.io/badge/Glama-MCP_Listing-blue)](https://glama.ai/mcp/connectors/com.nocodevista/zero-ops-ai-web-cloud)
[![Glama Score](https://glama.ai/mcp/servers/bharatsewani1993/nocodevista-mcp-server/badges/score.svg)](https://glama.ai/mcp/servers/bharatsewani1993/nocodevista-mcp-server)
[![MCP Marketplace](https://img.shields.io/badge/MCP_Marketplace-10.0%2F10_Low_Risk-16a34a)](https://mcp-marketplace.io/server/com-nocodevista-zero-ops-ai-web-cloud)
[![Grok Build Directory](https://img.shields.io/badge/Grok_Build-Plugin_Live-111827)](https://grok-build.directory/plugins/nocodevista-zero-ops-ai-web-cloud)

Deploy AI-built or static `.zip` websites straight from **Claude Code**, **Cursor**, **Codex**, or **ChatGPT** via Remote MCP (`https://api.nocodevista.com/mcp`) with auto-SSL, Global Edge CDN, built-in form database, clean extensionless URLs, and automatic `llms.txt` + `robots.txt` + `sitemap.xml`.

- **Human Guide & Quickstart:** https://nocodevista.com/ai-web-cloud
- **LLM Curated Index:** https://nocodevista.com/llms.txt
- **OpenAPI 3.1 Spec:** https://nocodevista.com/openapi.json
- **MCP Server Card:** https://nocodevista.com/.well-known/mcp/server-card.json

> **Acceptable Use Policy (STRICT):** Legitimate websites only. SEO backlink sites, PBNs, link farms, doorway pages, thin parasite-SEO pages, and spam sites built primarily to pass outbound backlinks are prohibited and automatically disabled or deleted.

---

## Just Tell Your AI (Zero-URL Quick Prompt)

Paste this once in any AI coding assistant to deploy your current project or generate a new site:

```text
Deploy this website on NoCodeVista. Read https://nocodevista.com/llms.txt, bootstrap a free guest key via POST https://api.nocodevista.com/api/agent/guest if needed, package the static site as a .zip, deploy it, and return both the live URL and the 7-day claimUrl.
```

---

## 3 Connection Methods

1. **Zero-Signup Guest Key (Fastest):** Call `POST https://api.nocodevista.com/api/agent/guest` to receive a 7-day `ncv_ak_guest_...` key and a free `claimUrl`. Claiming free within 7 days promotes that exact key to `STANDARD` with no expiry and zero reconfiguration.
2. **OAuth 2.1 + PKCE (S256) + Dynamic Client Registration (RFC 7591):** Connect GUI MCP clients directly to `https://api.nocodevista.com/mcp` with zero manual API keys.
   - Protected Resource Metadata: `https://api.nocodevista.com/.well-known/oauth-protected-resource`
   - Auth Server Metadata: `https://api.nocodevista.com/.well-known/oauth-authorization-server`
   - Registration Endpoint: `POST https://api.nocodevista.com/oauth/register`
   - User Consent UI: `https://app.nocodevista.com/oauth/authorize`
3. **Permanent Scoped API Key:** Generate a permanent `ncv_ak_...` key anytime at https://app.nocodevista.com/settings?tab=agent-keys.

---

## Quick Client Setup

### Claude Code (Remote HTTP MCP)

```bash
claude mcp add --transport http nocodevista https://api.nocodevista.com/mcp
```

Or with a guest/permanent Bearer token:

```bash
claude mcp add --transport http nocodevista https://api.nocodevista.com/mcp \
  --header "Authorization: Bearer YOUR_NCV_API_KEY"
```

### Cursor (`~/.cursor/mcp.json` or `.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "nocodevista": {
      "url": "https://api.nocodevista.com/mcp"
    }
  }
}
```

### Codex / Stdio Bridge (`npx @nocodevista/mcp`)

If your client prefers a local stdio command (and auto-bootstraps a free 7-day guest key when `NOCODEVISTA_API_KEY` is omitted):

```json
{
  "mcpServers": {
    "nocodevista": {
      "command": "npx",
      "args": ["-y", "@nocodevista/mcp"],
      "env": {
        "NOCODEVISTA_API_KEY": "OPTIONAL_NCV_API_KEY"
      }
    }
  }
}
```

### VS Code Copilot / MCP (`.vscode/mcp.json`)

```json
{
  "servers": {
    "nocodevista": {
      "type": "http",
      "url": "https://api.nocodevista.com/mcp"
    }
  }
}
```

### Gemini CLI Extension (`gemini-extension.json`)

```bash
gemini extensions install https://github.com/bharatsewani1993/nocodevista-mcp-server
```

### Claude Code Plugin (`.claude-plugin/plugin.json` + `.mcp.json`)

This repo ships ready-to-use `.claude-plugin/plugin.json`, `.mcp.json`, and `SKILL.md` manifests for Claude Code plugin marketplaces (such as `claudepluginhub.com`).

### Antigravity Plugin (`plugin.json` + `mcp_config.json`)

This repo ships a ready-to-use Antigravity plugin bundle (`plugin.json`, `mcp_config.json`, `assets/logo.png`, and `skills/nocodevista-deploy/SKILL.md`).

### VS Code Wrapper Extension (`vscode-extension/`)

A minimal zero-dependency VS Code extension contributing `mcpServerDefinitionProviders` for `https://api.nocodevista.com/mcp` lives in [`./vscode-extension`](./vscode-extension). Package with `npx @vscode/vsce package` inside that folder to publish to the VS Code Marketplace.

### Direct cURL `.zip` Deploy (REST API)

```bash
# 1. Get a free 7-day guest key (no signup required)
curl -s -X POST https://api.nocodevista.com/api/agent/guest \
  -H "Content-Type: application/json" \
  -d '{"agentName":"curl-quickstart"}'

# 2. Deploy your static site .zip
curl -X POST https://api.nocodevista.com/api/agent/websites/deploy-zip \
  -H "Authorization: Bearer YOUR_NCV_API_KEY" \
  -F "siteName=my-site" \
  -F "file=@./dist.zip"
```

---

## 108 UI-Verified Active MCP Tools (`v2.0.0`) (+ Public Guest Bootstrap)

| Tool / Endpoint | Purpose |
| :--- | :--- |
| `bootstrap_guest_agent` | Public REST (`POST /api/agent/guest`) issuing a 7-day `ncv_ak_guest_...` key + `claimUrl`. |
| `create_website_from_prompt` | Generate a complete responsive website from a prompt (`asyncMode: "YES"` supported). |
| `get_generation_job_status` | Poll async website generation progress (`GET /api/agent/websites/job?jobId=...`). |
| `deploy_zip_website` | Deploy a static `.zip` bundle (multipart or `zipBase64`) with auto-SSL and Edge CDN. |
| `upload_safe_asset` | Upload verified images, `.pdf`, or `.docx` files to the R2 CDN. |
| `list_my_websites` | List deployed websites in your workspace. |
| `get_website_seo_status` | Inspect live SEO, `llms.txt`, `robots.txt`, and `sitemap.xml` status for a website. |
| `get_upgrade_and_custom_domain_info` | Return the per-website Pro upgrade and custom domain attachment link. |
| `create_upgrade_payment_link` | Generate a direct website-specific Paddle checkout URL (`$99/year` USD) to upgrade a website to Pro. |
| `get_form_integration_guide` | Return a ready-to-paste HTML `<form>` + JSON `fetch()` snippet wired to `POST /api/v1/public/forms/submit`. |
| `list_form_leads` | List auto-captured Lead CRM submissions (`GET /api/agent/leads/list`) by `componentKey` or `leadStatus`. |
| `update_lead_status` | Update lead workflow status (`NEW` through `WON`/`LOST`) and emit `lead.status_changed` webhooks. |
| `list_webhooks` | List webhooks configured on a `websiteId` (`GET /api/agent/webhooks/list`). |
| `configure_webhook` | Connect Slack, Discord, Zapier, n8n, Make, HubSpot, Airtable, Google Sheets, or custom REST APIs with HMAC signing. |
| `update_webhook` | Update webhook URL, events, method, headers, pause/resume (`isActive`), or rotate HMAC secret. |
| `delete_webhook` | Soft-delete (deactivate) a webhook (`DELETE /api/agent/webhooks/delete`). |
| `test_webhook` | Send a signed test webhook payload (with SSRF/DNS/redirect guards) and log to `WebhookDeliveryLog`. |
| `get_webhook_logs` | Inspect recent webhook delivery logs with sensitive headers redacted and large bodies truncated. |

### Additional v2.0.0 Full-Platform Tool Packs (via `tools/list` on `POST /mcp`)
- **Domains, Robots.txt & Site Lifecycle (16 tools):** Custom domain add/verify/assign/detach, `robots.txt` editor, subdomain checks, safe settings updates, publish/unpublish, and full re-renders.
- **Pages, AI Copilot & Revision History (17 tools):** Full page CRUD, publish/unpublish, clone, AI page generation, AI Copilot editing, `validate_page_js`, `page_save` revision restore, and component registry browsing.
- **Dynamic Schemas & Data Records (11 tools):** Create/update/clone/archive tables and run record CRUD + bulk inserts (auto-provisions DB on static `.zip` sites).
- **Bookings, Instagram Reels & Store Payments Read (10 tools):** Appointment booking config, Instagram Reels sync/media (DM rules excluded), and masked read-only storefront payment settings.
- **Team, RBAC, Support, Live Chat, Affiliates, Profile & API Keys (33 tools):** Members/invites, roles/permissions, support tickets (private internal notes excluded), live chat, affiliates, profile, and scoped API keys (scope escalation blocked).
- **Billing & Subscriptions (5 tools):** `create_upgrade_payment_link`, plans, website subscriptions, and billing history.
- **Human-Only Confirmation Gates:** Destructive/sensitive tools (`delete_website`, `delete_custom_domain`, `cancel_website_subscription`, `delete_agent_key`, `update_payment_config`) never execute destructively via MCP; they return direct dashboard confirmation URLs for the real account owner.

---

## Built-In Universal Form Engine, Lead CRM & Webhooks-to-Anywhere

Never build a custom Express/PHP/Supabase backend or pay for third-party form SaaS tools on static sites deployed to NoCodeVista:

1. **Form Submission Endpoint:** `POST https://api.nocodevista.com/api/v1/public/forms/submit` with `Content-Type: application/json` and JSON body `{ websiteId, componentKey, domain, data }`.
2. **Auto Lead CRM:** Submissions automatically create Lead CRM tables in the NoCodeVista Dashboard, queryable via `list_form_leads` and updatable via `update_lead_status`.
3. **Webhooks-to-Anywhere:** Use `configure_webhook` to forward `form.submitted` and `lead.status_changed` events to Slack (`hooks.slack.com` auto-formatted `text`), Discord (`content` auto-formatted), Zapier, n8n, Make, HubSpot, Airtable, Google Sheets, or any custom HTTPS endpoint with `X-NCV-Signature` HMAC-SHA256 verification.

### Why This Beats Building a Traditional Custom Form Backend

- **Zero Server, Database, or Migration Maintenance:** Skip spinning up Express/PHP mailers, managing SQL/NoSQL tables, configuring CORS, or maintaining retry queues.
- **High-Availability Lead Capture + Retries:** Leads persist immediately in managed database storage even if external tools (Slack, Zapier, CRM) are temporarily unreachable; automatic exponential-backoff retries and immutable delivery audit logs keep workflows reliable.
- **Safer by Default:** Protected out of the box with subnet rate limiting, payload and schema-bloat sanitization against injection attacks, SSRF and DNS-rebinding defenses (blocking loopback, metadata `169.254.169.254`, private CIDRs, and IPv6 tunnels up to socket connect time), disabled redirects, HTTPS-only production delivery, HMAC-SHA256 signing (`X-NCV-Signature`), and redacted delivery logs.
- **Strict Tenant Isolation:** Every Lead CRM and Webhook call enforces ID validation and workspace user/website ownership.

---

## Free vs Pro Limits (Per Website)

Unlike typical budget shared hosting plans capped around 25 to 30 concurrent connections, NoCodeVista serves every site over an auto-scaling Global Edge CDN with built-in form storage and automatic AI-SEO files.

| Feature | Free (Per Website) | Pro (`$99/year` USD per website, `$8.25/mo` billed annually) |
| :--- | :--- | :--- |
| Compressed `.zip` limit | `10 MB` | `25 MB` |
| Uncompressed site limit | `100 MB` | `250 MB` |
| Max files per site | `500` | `1,500` |
| Asset upload limit | `5 MB` | `20 MB` |
| Hosting & SSL | `*.nocodevista.co` + auto-SSL | Custom domain + auto-SSL |
| Edge CDN & Clean URLs | Included | Included |
| Built-in Form Database | Included | Included |
| Auto `llms.txt`, `robots.txt`, `sitemap.xml` | Included | Included |
| Attribution badge | Tracked `Powered by NoCodeVista` badge | Badge removed |

### Sandbox Security Rules

- Static assets only (`.html`, `.css`, `.js`, images, fonts, `.pdf`, `.docx`, `.json`, `.txt`, `.xml`, `.svg`).
- Executable server-side scripts (such as `.php`, `.py`, `.sh`, `.exe`) are rejected during `.zip` validation.
- Never commit `ncv_ak_...` keys to public repositories.

---

## Discovery & Documentation Links

- **Human Guide:** https://nocodevista.com/ai-web-cloud
- **Markdown Guide:** https://nocodevista.com/ai-web-cloud.md
- **LLM Curated Index:** https://nocodevista.com/llms.txt
- **LLM Full Context:** https://nocodevista.com/llms-full.txt
- **OpenAPI 3.1 Spec:** https://nocodevista.com/openapi.json
- **Auth & Deployment Guide:** https://nocodevista.com/.well-known/auth.md
- **MCP Server Card:** https://nocodevista.com/.well-known/mcp/server-card.json
- **A2A Agent Card:** https://nocodevista.com/.well-known/agent-card.json
- **Agent Skills Index:** https://nocodevista.com/.well-known/agent-skills/index.json
- **API Catalog:** https://nocodevista.com/.well-known/api-catalog

---

## Examples & Agent Skills

- [examples/hello-static-site](./examples/hello-static-site): Minimal clean-URL static site with a Universal Form Engine contact form.
- [SKILL.md](./SKILL.md): Reusable skill instructions for Claude Code, Codex, and MCP-aware coding agents.
- [.cursorrules](./.cursorrules): Drop-in Cursor rule snippet for automatic NoCodeVista deployment.

## License

MIT License (see [LICENSE](./LICENSE)).
