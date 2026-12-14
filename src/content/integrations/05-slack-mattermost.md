---
title: Slack and Mattermost
description: Create, list and finish your TasksPipes tasks from Slack or Mattermost with the /taskspipes command, a message shortcut and link previews; how an administrator sets up the Slack app or the Mattermost command.
---

Once an administrator has set it up, you work on your tasks from the chat with **`/taskspipes`**. To post a pipe's
events to a channel instead, see [Webhooks](/integrations/webhooks#chat-channels).

## Commands

- `/taskspipes new <title>` — a task in your *Personal* pipe;
- `/taskspipes mine` — your tasks to do, the most urgent first (ten at most);
- `/taskspipes TP-123` — a task: its column, owner and due date, with a link;
- `/taskspipes done TP-123` — finishes it (its pipe's done column), as does the **Mark as done** button under a task;
- `/taskspipes unlink` — unlinks your chat account; `/taskspipes` alone explains the commands.

Answers are seen by you only.

## Linking your chat account

The first time, the command gives a link. Open it signed in to TasksPipes and confirm: your chat account is then
linked to yours, and the command acts with your own rights, as in the app. Linked accounts are listed, and can be
unlinked, in **Settings › Slack, Mattermost and Teams**. For Teams, see [Microsoft Teams](/integrations/teams).

## In Slack

- A **message shortcut**, *Create a task* in a message's menu, opens a form: the title and description come from the
  message; choose the pipe (any pipe you are a member of).
- **Links to tasks** posted in a channel get a preview (title, column, owner, due date) when the person who posted
  them is linked and may see the task.

Confidential tasks show only their number in the chat, and get no preview.

## Setting it up (administrators)

*Administration › Settings › Slack, Mattermost and Teams* shows the addresses to use. Slack or Mattermost must be able to
reach the instance.

**Slack**: create an app at [api.slack.com/apps](https://api.slack.com/apps) (*From scratch*), then:

1. *Slash Commands*: a command `/taskspipes`, request URL `<APP_URL>/integrations/slack/commands`.
2. *Interactivity & Shortcuts*: on, request URL `<APP_URL>/integrations/slack/interactions`; add a **message
   shortcut** named *Create a task* with the callback ID `create_task`.
3. *Event Subscriptions* (link previews, optional): on, request URL `<APP_URL>/integrations/slack/events`; under
   *App unfurl domains*, the instance's host; subscribe to the bot event `link_shared`.
4. *OAuth & Permissions*: bot scopes `commands`, `chat:write`, and `links:read`, `links:write` for previews; install
   the app in the workspace.
5. In TasksPipes, paste the **signing secret** (*Basic Information › App Credentials*) and the **bot token**
   (`xoxb-…`), or set `SLACK_SIGNING_SECRET` and `SLACK_BOT_TOKEN`.

Every request from Slack is checked against the signing secret, and refused when older than five minutes.

**Mattermost**: *Integrations › Slash Commands › Add*, trigger word `taskspipes`, request URL
`<APP_URL>/integrations/mattermost/commands`, method POST. Paste the token Mattermost gives in TasksPipes (or in
`MATTERMOST_COMMAND_TOKENS`, comma-separated when several teams have one). The **Mark as done** buttons call
`<APP_URL>/integrations/mattermost/actions`: if the instance is on an internal address, allow its host in
*System Console › Developer › Allow untrusted internal connections*.
