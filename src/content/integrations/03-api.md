---
title: Public API
description: The TasksPipes public REST API: create personal access tokens, call the documented, versioned endpoints, and see what tokens are not allowed to do.
---

## Access tokens

In **Settings › Access tokens**, create a token for a script or another tool:

- it is shown **once**, at creation; only its hash is kept;
- it has a name, an expiry (30 days, 90 days, a year, or never) and a scope: **read only**, or **read and write**;
- it acts with exactly your rights, and can be revoked at any time.

## Calling the API

The API lives under **`/api/v1`**. Send the token as a bearer token:

```shell
curl -H "Authorization: Bearer tp_…" https://tasks.example.com/api/v1/me/tasks
```

It covers your account, people, spaces, pipes and their tasks, your tasks, the calendar, the search, creating pipes,
creating, changing, moving, sending and commenting tasks, dependencies and related tasks, labels, logged time, sub-tasks, and models
(pipe and task types: `GET /catalog`, then `POST`, `PUT` and `DELETE` on `/catalog/pipe-types` and `/catalog/task-types`).

Among them: a space's overview (`GET /api/v1/spaces/{id}/portfolio`), and a pipe's webhooks — `POST
/api/v1/pipes/{id}/webhooks` creates one and returns it with its secret, `DELETE /api/v1/webhooks/{id}` removes it;
existing webhooks are not listed, since the list holds their secrets. The [n8n node](/integrations/n8n) and the [Zapier and Make apps](/integrations/zapier-make) use them.

The **OpenAPI** description is at `/api/v1/openapi.json`, browsable at **`/api/v1/docs`** (Swagger UI) on your
instance.

## What tokens cannot do

Tokens are accepted on `/api/v1` only. They never manage tokens, account settings, data export, account deletion or
administration: those need a signed-in session. The API is limited to 600 requests per minute per token.
