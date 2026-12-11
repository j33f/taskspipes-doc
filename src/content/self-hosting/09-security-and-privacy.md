---
title: Security and GDPR
description: What to send an IT security team or a data protection officer evaluating TasksPipes: architecture and data flows, encryption, sign-in, logs, backups, third parties, the rights of the people, and answers to the usual questionnaire.
---

TasksPipes holds no certification (SOC 2, ISO 27001): it is software you run yourself, and the certifications that
matter are those of **your** hosting and **your** processes. This page gathers what an IT security team or a data
protection officer asks, so that you can answer from facts. It describes the software as published; each point links
to where it is set.

## Architecture and data flows

- **One application** (a Node.js server serving the web app and its API), **one PostgreSQL database**, and a Redis
  holding only rate-limit counters (nothing on disk). Files attached to tasks are kept **in the database**: a database
  backup is a full backup. Several instances can share the database ([Kubernetes](/self-hosting/kubernetes)).
- **Where it runs is your choice**: your servers, your cloud account, your country. No data goes to the publisher of
  TasksPipes: no telemetry, no licence server. The only call the server makes on its own is the check for new
  versions (GitHub's public releases API), which can be turned off (`UPDATE_CHECK=false`).
- **The web app loads nothing from elsewhere**: no CDN, no web fonts, no analytics, no third-party script.
- **Outgoing connections** happen only for what you turn on: your SMTP server, Outline, your identity provider, the AI
  provider you choose, webhooks people set up, Slack or Mattermost, browsers' push services, and the S3-compatible
  storage of backup copies. Addresses on internal networks are refused for webhooks and Outline unless allowed.
- The container runs as an unprivileged user.

## Encryption

- **In transit**: TasksPipes is served behind a reverse proxy doing TLS (the installer sets up Caddy with automatic
  certificates). Cookies are `HttpOnly`, `SameSite=Lax`, and `Secure` with an `https://` address.
- **Secrets in the database** — Outline tokens, two-factor (TOTP) keys, calendar links, webhook secrets, secret
  settings (SMTP password, AI key, OAuth secrets, SCIM token…) — are encrypted with **AES-256-GCM**, with a key
  derived from `APP_SECRET`, which is kept outside the database (in `.env` or a Kubernetes Secret).
- **Tokens** (sessions, access tokens, AI agent tokens, sign-in links) are kept as **SHA-256 hashes**: a copy of the
  database does not let anyone sign in.
- **Backups** can be encrypted with a passphrase (GnuPG, AES-256) before leaving the server
  ([Backups](/self-hosting/backups)).
- **Push notifications** are encrypted end to end (RFC 8291): browsers' push services carry them without reading them.
- **At rest**, the database files are as protected as your disks: use the encryption of your hosting (encrypted
  volumes, managed PostgreSQL with encryption at rest).

## Authentication

There are **no passwords** in TasksPipes: none to leak, reuse or reset.

- **Company sign-in**: OpenID Connect (authorization code with PKCE, ID token checked against the provider's keys) or
  **SAML 2.0** (signed assertions, bound to the request this browser made, used once). E-mail domains can be limited.
- **Provisioning (SCIM 2.0)**: your identity provider creates accounts, deactivates them (sessions closed at once) and
  sets the members of teams. See [Sign-in methods](/self-hosting/sign-in).
- **Outline**: OAuth, or a personal API key.
- **E-mail accounts**: one-time sign-in links (valid 20 minutes, once), with optional **two-factor authentication**: a
  code from an app (TOTP) and/or **passkeys** (WebAuthn).
- **Sessions** last 30 days by default (`SESSION_DAYS`) and are closed at once when an account is disabled.
- **Administrators** are named in the configuration (`ADMIN_EMAILS`), never in the app; they can disable any account.
- **Rate limits** protect every route that signs in or checks a secret, with longer blocks for repeated offences
  ([Operations](/self-hosting/operations)).
- **API and AI agents**: personal access tokens (read, or read and write, with an expiry) and agent tokens limited to
  the spaces and permissions their owner chose; both can be revoked at any time.

## Access control

Data lives in personal spaces and team spaces; a pipe is private to its space or open. **Confidential** pipe types
(learner follow-up, private life…) are always private, their tasks never leave their space, and they are **never sent
to the AI**, to webhooks or to AI agents; the chat shows only their number. The full rules: [Access rules](/guide/access-rules).

## Logs and traceability

- **Every change to a task** is kept in its history: who, when and what (column, owner, dates, fields, comments),
  marked when an access token or an AI agent was used.
- **Server logs** (JSON, on standard output, for your log collector) record requests, sign-ins and administrative
  actions. Cookies, `Authorization` headers and calendar tokens are masked. Their retention is your platform's.

## Backups and continuity

A backup is one archive: the whole database (files included) and the configuration, with checksums checked before a
restore. Backups can be planned, kept for a number of days, encrypted and copied to S3-compatible storage; restoring
and moving to another server are scripted ([Backups](/self-hosting/backups)). One-click updates back the database up
first.

## Third parties (sub-processors)

TasksPipes' publisher is not a sub-processor: you run the software. The services it may send personal data to are
those **you** configure, each one optional:

| Service | What it receives | When |
| --- | --- | --- |
| SMTP server | E-mail addresses, names, task titles in notifications and reports | E-mail is set up |
| AI provider (Anthropic, OpenAI, Mistral, OpenRouter, or a local Ollama) | The text of the tasks a person asks about, never confidential pipes | An administrator sets up the AI |
| Identity provider (OIDC, SAML, SCIM) | What it already knows: who signs in, and the accounts it provisions | Company sign-in is set up |
| Outline | Documents linked to tasks, reports exported there | Outline is used |
| Slack, Mattermost | Task titles, columns and owners in answers to commands; never confidential tasks | An administrator sets up the chat commands |
| Webhook receivers | Task events of a pipe (never confidential or team-only pipes) | A member sets up a webhook |
| Browsers' push services | Encrypted notifications they cannot read | A person turns push on |
| S3-compatible storage | Backup archives, encrypted if you choose | Backup copies are set up |

With a **local AI** (Ollama on your network), no task text leaves your infrastructure.

## Rights of the people (GDPR)

- **Access and portability**: anyone downloads their data from *Settings › Your data*: a zip archive with a
  `data.json` (profile, teams, the tasks they wrote, sent or own with their history and sub-tasks, their comments) and
  the files of those tasks.
- **Erasure**: e-mail accounts delete themselves from the same page (confirmed by a two-factor code or a link). Their
  personal space and its tasks go; what they did in shared spaces stays in the history under a **Deleted account**
  placeholder that nothing links back to them. Outline and company accounts come from their identity source: disable
  them there (SCIM does it here at once) or in *Administration*.
- **Rectification**: people change their name, picture and settings themselves.
- **Minimisation**: an account is a name, an e-mail address and a picture if the person adds one; no tracking, no
  advertising, no profiling.

## Answers to the usual questionnaire

| Question | Answer |
| --- | --- |
| Where is the data hosted? | Where you install it (your servers or cloud account). |
| Does the vendor have access to the data? | No: no telemetry, no remote access. |
| Is data encrypted in transit? | Yes, TLS at the reverse proxy. |
| Is data encrypted at rest? | Secrets and tokens by the application (AES-256-GCM, SHA-256 hashes); the rest by your storage's encryption. |
| SSO? | OpenID Connect and SAML 2.0. |
| Provisioning and deprovisioning? | SCIM 2.0 (users and groups). |
| MFA? | TOTP and passkeys for e-mail accounts; your identity provider's MFA for company sign-in. |
| Are passwords stored? | There are none. |
| Audit trail? | The history of every task change; JSON server logs. |
| Backups and restore? | Scripted, encrypted, copied off-site to S3-compatible storage, checked before restoring. |
| Is AI used on our data? | Only if an administrator sets up a provider, only when a person asks, never on confidential pipes; a local model is possible. |
| Export and deletion for a person? | Yes, self-service (zip export, account deletion). |
| Is the source code available? | Yes, on GitHub, under the Business Source License 1.1. |
| Security updates? | Published as releases; one-click updates on the server. |
| Reporting a vulnerability? | Privately, through GitHub's security advisories on the repository (see its `SECURITY.md`). |
