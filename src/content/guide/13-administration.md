---
title: Administration
description: Administer a TasksPipes instance: manage accounts, change e-mail, Outline and sign-in settings without a restart, review the history of changes, and follow the backups.
---

Administrators of the instance are named by the `ADMIN_EMAILS` variable, never in the app. Only an e-mail account,
an Outline account of the server set in `OUTLINE_URL`, or a company sign-in account whose address the provider
vouches for can be one. They find **Administration** in the account menu.

## Accounts

The **Accounts** tab lists every account — kind, Outline server, last sign-in, state — and can **disable** one: its
sessions and open pages are closed at once, it can no longer sign in, its tasks and history stay. It can be enabled
again. An administrator cannot disable themselves or another administrator. Outline accounts suspended or removed in
Outline are disabled on their own (*Disabled: suspended in Outline*) and come back once active there again; an account
an administrator disabled stays disabled.

**Allow e-mail sign-in**, on an Outline account, lets it also sign in with a link sent to its Outline address. It then
keeps its access if it is suspended in Outline or leaves it (without Outline's documents when signed in by e-mail),
and it can turn on two-factor authentication, which is then asked after Outline too. The *×* next to the address takes
the e-mail sign-in back.

## Settings

The **Settings** tab manages the instance while it runs, without a restart:

- **Instance** — its **language**, in which TasksPipes writes to people who chose none and whose browser it has not
  seen yet (e-mails, reports, AI summaries); English by default, or `DEFAULT_LOCALE` (which then locks it);
- **E-mail (SMTP)** — server, port, TLS, user, password, sender, and a *Send me a test e-mail* button;
- **Outline** — on or off (off, Outline accounts are signed out and cannot sign in, their tasks stay), main server,
  its API address, other servers allowed, internal addresses, a single workspace, sign-in with an API key;
- **Outline OAuth** — client id and secret, with the redirect URL to copy;
- **Accounts without Outline** — sign-up, invitations by e-mail, and the **e-mail domains** allowed;
- **Company sign-in (OpenID Connect)** — on or off, issuer, client, secret, button label, scopes, domains;
- **Company sign-in (SAML 2.0)** — on or off, the provider's sign-in URL, entity ID and signing certificate, button
  label, domains, with the entity ID and reply URL to give the provider (see [Sign-in](/self-hosting/sign-in));
- **Provisioning (SCIM 2.0)** — the token the identity provider sends, with the base URL to give it;
- **Slack, Mattermost and Teams** — Slack's signing secret and bot token, Mattermost's command tokens, the Teams bot's
  app ID, secret and tenant, with the addresses to give them and the Teams app to download (see
  [Slack and Mattermost](/integrations/slack-mattermost) and [Microsoft Teams](/integrations/teams));
- **Migration from Microsoft Planner** — the application that lets people sign in with Microsoft to bring their plans,
  with the redirect URL to give it (see [Configuration](/self-hosting/configuration#microsoft-planner));
- **AI agents (MCP)** — whether people may connect AI assistants to their tasks (off by default; see
  [AI agents](/integrations/ai-agents));
- **AI assistant** — the AI built into TasksPipes, one for the whole instance: a provider (Anthropic, OpenAI,
  Mistral AI, OpenRouter, Ollama) or *Other* — any server speaking the OpenAI or the Anthropic API, with its address.
  Then its API key (encrypted), the **model** (*Find the models* lists those the AI offers, even before saving) and the
  **effort** (how much a model that thinks may think). *Test the connection* asks it a short question. An AI on an
  internal address, such as Ollama on the same machine, must be allowed explicitly. Confidential pipes are never sent
  to it. On a task, it [rewords and completes](/guide/tasks#ai-assistant) it and asks its questions; in the [search](/guide/search#ask-the-assistant), it answers questions about your tasks; in one's [daily report](/guide/reports#sum-up-my-day), it sums the day up.
  When the AI fails (an error of its server, an answer that cannot be read), the server's log gets a line
  `AI answer refused (…)` with the provider, model, token limit, HTTP status and the answer as it came, the key
  masked: `docker compose logs app | grep "AI answer"`. A model that spent its tokens reasoning and wrote nothing is
  asked once more with four times as many (32,000 at most).

A setting given by the server's environment (`.env`) wins and shows **locked**. Secrets are encrypted and never shown
again: they can only be replaced or removed. A change that would leave you, or every administrator, unable to sign in
is refused.

## History of changes

Every change of a setting is listed: who, when, before and after — never a secret.

## Backups

The **Backups** tab shows how the instance is backed up on its server: the plan (when, how many kept, encrypted or not,
the copy on S3-compatible storage), the last good backup, and the recent ones — planned, by hand, before an update
or a restore — with their size and errors. The tab is marked when something is wrong, and the administrators are told
by e-mail and push notification when a backup fails, when its copy fails, or when planned backups stop coming.

Backups are made and planned on the server, not in the app: see
[Backups, restore and moving](/self-hosting/backups).
