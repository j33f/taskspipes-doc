---
title: Microsoft Teams
description: Create, list and finish your TasksPipes tasks from Microsoft Teams with the TasksPipes bot, a Create a task message action and link previews; how an administrator registers the bot and installs the app.
---

Once an administrator has installed it, you work on your tasks by writing to the **TasksPipes bot** in a personal chat
in Teams. It understands the same commands as [Slack and Mattermost](/integrations/slack-mattermost), without the
`/taskspipes`.

## Commands

- `new <title>` — a task in your *Personal* pipe;
- `mine` — your tasks to do, the most urgent first (ten at most);
- `TP-123` — a task: its column, owner and due date, with a link;
- `done TP-123` — finishes it (its pipe's done column), as does the **Mark as done** button under a task;
- `unlink` — unlinks your Teams account; any other message explains the commands.

The bot works in a personal chat only. Teams cannot show an answer to one person in a channel, so there the bot only
asks you to write to it in private: your tasks, and the link to your account, are never shown to a whole channel.

## Linking your Teams account

The first time, the bot gives a link. Open it signed in to TasksPipes and confirm: your Teams account is then linked
to yours, and the bot acts with your own rights, as in the app. Linked accounts are listed, and can be unlinked, in
**Settings › Slack, Mattermost and Teams**.

## Messages and links

- **Create a task**, in a message's *More actions* menu, opens a form. The title and description come from the
  message; choose the pipe (any pipe you are a member of).
- **Links to tasks** pasted in a message get a preview when you are linked and may see the task: title, column,
  owner and due date.

Confidential tasks show only their number in the chat, and get no preview.

## Setting it up (administrators)

A bot registered with Azure, and a Teams app that points to it. Teams must be able to reach the instance.

1. In the [Azure portal](https://portal.azure.com), create an **Azure Bot** (the free F0 plan is enough).
   - Choose type *Single Tenant* for your organization only, or *Multi Tenant*, with a new Microsoft Entra app.
   - Its *Configuration* gives the **Microsoft App ID**.
   - *Manage Password* opens the Entra app, where *Certificates & secrets › New client secret* gives the
     **secret**.
2. In *Configuration*, set the **messaging endpoint**: `<APP_URL>/integrations/teams/messages`. Under *Channels*,
   add **Microsoft Teams**.
3. In TasksPipes, *Administration › Settings › Slack, Mattermost and Teams*, paste the app ID and the secret. For a
   single-tenant bot, also paste the **tenant ID** (the *Directory (tenant) ID* of the Entra app). You can set
   `TEAMS_APP_ID`, `TEAMS_APP_PASSWORD` and `TEAMS_TENANT_ID` instead.
4. **Download the Teams app** from the same settings. The package is made for your instance: the bot, its commands,
   the *Create a task* action, and link previews for the instance's host.
   - To offer it to everyone, upload it in the Teams admin center: *Teams apps › Manage apps › Upload new app*.
   - Where custom apps are allowed, it can also be uploaded in Teams: *Apps › Manage your apps › Upload an app*.

Every request from Teams carries a token signed by the Bot Framework. TasksPipes checks it against the Bot
Framework's published keys: the token must be for this bot, still valid, and must name the service the answer goes
to. The bot answers through that service with a token of its own, asked of Microsoft Entra with the secret.
