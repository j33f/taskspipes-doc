---
title: Configuration
description: Every TasksPipes environment variable, for Outline, e-mail, accounts and company sign-in, and which settings an administrator can manage in the app.
---

TasksPipes is configured with environment variables, in `.env`.

The e-mail, Outline and sign-in settings can also be managed in the app by an administrator (*Administration ›
Settings*). A variable set here (and not empty) wins and shows locked there; leave it out to manage the setting in the
app. Those are `SMTP_*`, `MAIL_FROM`, `OUTLINE_*`, `ALLOW_API_KEY_LOGIN`, `ALLOW_EMAIL_SIGNUP`,
`ALLOW_EMAIL_INVITATIONS`, `EMAIL_DOMAINS`, `OIDC_*`, `SAML_*`, `SCIM_TOKEN`, `SLACK_SIGNING_SECRET`, `SLACK_BOT_TOKEN`,
`MATTERMOST_COMMAND_TOKENS`, `TEAMS_*`, `MICROSOFT_*`, `MCP_ENABLED` and `AI_*`.

## Essentials

| Variable | Purpose |
| --- | --- |
| `APP_URL` | Public URL of TasksPipes (OAuth callbacks, links in e-mails and calendars). Passkeys need it in `https://` (or `localhost`) and are bound to its host name: on another domain, people add them again. |
| `APP_SECRET` | At least 32 characters. Encrypts tokens, secrets and settings in the database. |
| `POSTGRES_PASSWORD` | Password of the bundled database (`DATABASE_URL` with a database of your own, whose account may create the `pgcrypto` and `unaccent` extensions). |
| `APP_PORT`, `APP_BIND` | Port published on the host (3000) and its address (`127.0.0.1`). |
| `ADMIN_EMAILS` | Administrators of the instance, comma-separated addresses. |

## Outline

| Variable | Purpose |
| --- | --- |
| `OUTLINE_ENABLED` | `false` turns Outline off: no sign-in with Outline, no Outline documents. |
| `OUTLINE_URL` | Outline server known to the instance, needed for OAuth sign-in. |
| `OUTLINE_API_URL` | Internal URL the server uses to reach Outline (e.g. `http://outline:3000`). |
| `OUTLINE_OAUTH_CLIENT_ID`, `OUTLINE_OAUTH_CLIENT_SECRET` | OAuth sign-in (see [Sign-in](/self-hosting/sign-in)). |
| `ALLOW_API_KEY_LOGIN` | `true` (default) lets people sign in with a personal Outline API key. |
| `OUTLINE_TEAM_ID` | Only accept accounts of one workspace of `OUTLINE_URL`. |
| `OUTLINE_ALLOWED_HOSTS` | Outline servers people may type (`*.example.com` allowed); empty: any public https server. |
| `OUTLINE_ALLOW_PRIVATE` | `true` also accepts servers over http or on internal addresses. |

## E-mail and accounts without Outline

| Variable | Purpose |
| --- | --- |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | The SMTP server (587 with STARTTLS, or 465 with `SMTP_SECURE=true`). |
| `MAIL_FROM` | Sender, e.g. `TasksPipes <tasks@example.com>`. |
| `ALLOW_EMAIL_SIGNUP` | `true` (default) lets anyone create an account with an e-mail address (needs SMTP). |
| `ALLOW_EMAIL_INVITATIONS` | `true` (default) lets people invite others by e-mail. |
| `EMAIL_DOMAINS` | E-mail domains allowed to sign up or be invited, comma-separated (all by default). |

## Company sign-in (OpenID Connect)

| Variable | Purpose |
| --- | --- |
| `OIDC_ISSUER`, `OIDC_CLIENT_ID`, `OIDC_CLIENT_SECRET` | The provider and the confidential client registered there, with the redirect URI `APP_URL/auth/oidc/callback`. |
| `OIDC_NAME` | Label of the button (*Continue with …*). |
| `OIDC_SCOPES` | Scopes asked; `openid email profile` by default. |
| `OIDC_ALLOWED_DOMAINS` | E-mail domains allowed to sign in this way. |
| `OIDC_ENABLED` | `false` turns it off while keeping its settings. |

## Company sign-in (SAML) and provisioning (SCIM)

| Variable | Purpose |
| --- | --- |
| `SAML_ENTRY_POINT`, `SAML_IDP_CERT` | The provider's single sign-on URL and its signing certificate (PEM or base64, several separated by commas). Off without them. See [Sign-in](/self-hosting/sign-in). |
| `SAML_IDP_ISSUER` | Optional: the provider's entity ID, checked in its answers. |
| `SAML_NAME`, `SAML_ALLOWED_DOMAINS`, `SAML_ENABLED` | Button label (default `SSO`), e-mail domains allowed (all by default), `false` to turn it off while keeping its settings. |
| `SCIM_TOKEN` | Turns SCIM provisioning on: the bearer token the identity provider sends. |

## Slack, Mattermost and Teams

| Variable | Purpose |
| --- | --- |
| `SLACK_SIGNING_SECRET`, `SLACK_BOT_TOKEN` | The `/taskspipes` command, message shortcut and link previews in Slack (see [Slack and Mattermost](/integrations/slack-mattermost)). Off without the signing secret. |
| `MATTERMOST_COMMAND_TOKENS` | The `/taskspipes` command in Mattermost: the token of each slash command, comma-separated. Off when empty. |
| `TEAMS_APP_ID`, `TEAMS_APP_PASSWORD`, `TEAMS_TENANT_ID` | The TasksPipes bot in Microsoft Teams: its Microsoft Entra app ID and client secret, and its tenant for a single-tenant bot (see [Microsoft Teams](/integrations/teams)). Off without the ID and the secret. |

## Microsoft Planner

People can migrate their plans [from Microsoft Planner](/migration/microsoft-planner) by signing in with Microsoft, once an
application is registered. Optional: without it, they paste an access token or import an Excel file.

1. In the [Microsoft Entra admin center](https://entra.microsoft.com), register an application, with the **Web** redirect URI
   `APP_URL/auth/microsoft/callback`.
2. Add the **delegated** permissions of Microsoft Graph `Tasks.Read`, `User.ReadBasic.All` and `Team.ReadBasic.All`. All
   three only read; your organization may require an administrator's consent.
3. Create a client secret, then set these variables, or fill in *Administration › Settings*.

| Variable | Purpose |
| --- | --- |
| `MICROSOFT_CLIENT_ID`, `MICROSOFT_CLIENT_SECRET` | The application (client) ID and its secret. |
| `MICROSOFT_TENANT_ID` | The directory (tenant) ID, for an application of one organization; empty for any organization. |

## Everything else

| Variable | Purpose |
| --- | --- |
| `REDIS_URL` | Redis holding the rate limit counters (the bundled one by default). |
| `TIMEZONE`, `REPORT_HOUR` | Time zone and hour (18 by default) of the reports. |
| `DEFAULT_LOCALE` | Language of the instance, when neither the profile nor the browser gives one (`en`, `fr`, `es`…): e-mails, reports and AI summaries of people who chose none and whose browser was never seen. Also in Administration › Settings › Instance; set here, it is locked there. |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` | Push notification keys; derived from `APP_SECRET` by default. |
| `WEBHOOK_ALLOW_PRIVATE` | `true` lets webhooks reach http and internal addresses. |
| `MIGRATION_ALLOW_PRIVATE` | `true` lets migrations read a Jira Data Center on an internal network (https still required). Every member can then have the server call internal https addresses. Off by default. |
| `SESSION_DAYS` | Session length, 30 days by default. |
| `LOG_LEVEL` | `info` by default. |
| `MCP_ENABLED` | `true` lets people connect [AI agents](/integrations/ai-agents) over MCP (`/mcp`). Off by default. |
| `AI_PROVIDER`, `AI_URL`, `AI_API`, `AI_API_KEY`, `AI_MODEL`, `AI_EFFORT`, `AI_ALLOW_PRIVATE` | The built-in AI assistant: provider (`anthropic`, `openai`, `mistral`, `openrouter`, `ollama` or `other`), address up to the version (`https://…/v1`), API of an `other` server (`openai` or `anthropic`), key, model, effort (`low`, `medium`, `high`), and `true` to allow an internal address. Optional; also in *Administration › Settings › AI assistant*. |
| `HOST` | Address the server listens on: `0.0.0.0` by default; `127.0.0.1` when it runs without Docker behind a proxy on the same machine. |
| `REALTIME_SHARED` | `false` turns off sharing live updates between [several instances](/self-hosting/operations#several-instances) through PostgreSQL. On by default, harmless with one instance. |
| `LISTEN_DATABASE_URL` | Connection used to listen to the other instances, when `DATABASE_URL` goes through PgBouncer in transaction mode. |
