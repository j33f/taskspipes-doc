---
title: Connect an AI assistant
description: Step by step, connect claude.ai (no token), Claude Code, Cursor or another AI assistant to your TasksPipes tasks over MCP, choose what it may do, and disconnect it.
---

You can let an AI assistant work on your tasks for you: *"what is due this week?"*, *"sum up the Sales pipe"*,
*"create a task to call the supplier on Monday"*, *"log 30 minutes on TP-42"*. The assistant talks to TasksPipes over
**MCP** (the Model Context Protocol), as you, with only what you allow.

You need nothing but your account. If **AI agents (MCP)** does not show in your settings, the administrator of your
instance has not turned it on: ask them.

## The quickest way: claude.ai

With **claude.ai** there is no token to copy: Claude signs in to TasksPipes and you say what it may do. The connector
then also works in the Claude Desktop and mobile apps.

1. In claude.ai: **Settings › Connectors › Add custom connector**. Name it (e.g. *TasksPipes*) and give the address
   of your instance followed by `/mcp`, e.g. `https://tasks.example.com/mcp`. Leave the advanced OAuth settings empty.
   Click **Add**, then **Connect**.
2. TasksPipes opens in a new window. Sign in if needed. The page **Connect an application** shows:
   - who asks — *Claude* — and **where you will be sent back: `claude.ai`**. Only allow it if that is the site you
     started from;
   - what it may do besides reading: only **reading** is ticked; Claude asks for everything, and *asked* marks each
     permission it asked for. Tick only what you need;
   - the spaces it may reach: all of yours, or only some.
3. Click **Allow**. You are back in claude.ai, connected. Ask, for instance, *"What are my TasksPipes tasks due this
   week?"*.

The connection shows in **Settings › AI agents (MCP)**, marked *Connected with OAuth*. To change what it may do or
where, click **Change** next to it: no need to connect it again (see [Change what it may do](#change-what-it-may-do)).

Other assistants (Claude Code, Cursor…) use a **token** you copy: follow the steps below.

## 1. Connect an agent in TasksPipes

Open the account menu (your name at the bottom of the sidebar) › **Settings** › **AI agents (MCP)**.

1. **Name it** after the assistant, e.g. *Claude* or *Cursor*. What it does shows in the history of the tasks with an
   **MCP** tag next to your name; the agent's name shows on hover, to everyone who can open them.
2. **Choose what it may do besides reading.** Leave everything unticked for an assistant that only answers questions.
   - *Create and change tasks* — create tasks in your pipes and change everything you could: title, description,
     column, dates, priority, points, sprint, estimate, task type and fields (files excepted), owner, labels,
     sub-tasks (add, check, rename, reorder) and dependencies; move them to another pipe of the same space.
   - *Comment* — comment on tasks as you (comments can @mention people).
   - *Log my time* — log time on tasks as you.
   - *Send tasks to other people* — send a task to someone's incoming. Only tick it if you need it.
   - *Create and move pipes in my spaces* — create a pipe from a pipe type, with its starter tasks if you wish, and move a
     pipe with its tasks to one of your teams.
   - *Create and change my models* — make pipe types and task types of your own, and change those you made.
   - *Delete* — delete sub-tasks, time entries and files, as you could, and your models if it may make them (never a
     task). Off unless you tick it.
3. **Choose where.** *All my spaces*, or *Only these:* and tick the spaces it may reach. The others do not exist for it.
4. **Choose how long:** 7, 30 or 90 days, or *Never expires*. A shorter time is safer; you can connect it again later.
5. Click **Connect an agent**.

The **token** is shown **once**: copy it now. The page also gives the MCP address of your instance
(`https://<your instance>/mcp`) and a command ready for Claude Code.

> Keep the token like a password: whoever has it acts as you, within what you allowed.

## 2. Add it to your assistant

Every MCP client needs the same two things: the **address** (`https://<your instance>/mcp`, "Streamable HTTP") and
the **token**, sent as `Authorization: Bearer tp_…`. Replace `https://tasks.example.com` and `tp_…` below with yours.

### Claude Code

Paste the command the settings gave you:

```shell
claude mcp add --transport http taskspipes https://tasks.example.com/mcp --header "Authorization: Bearer tp_…"
```

Then run `claude mcp list`: *taskspipes* should show **Connected**. Ask, for instance, *"What are my TasksPipes tasks
due this week?"*.

### Cursor

In Cursor's MCP settings (or `~/.cursor/mcp.json`), add:

```json
{
  "mcpServers": {
    "taskspipes": {
      "url": "https://tasks.example.com/mcp",
      "headers": { "Authorization": "Bearer tp_…" }
    }
  }
}
```

### Claude Desktop and other clients

Claude Desktop and the Claude mobile apps use the connectors added in claude.ai (see
[the quickest way](#the-quickest-way-claude-ai)): nothing to set up there. To use a token instead, or with other
clients that only start local servers, go through the `mcp-remote` bridge.

Clients that only start local servers can reach TasksPipes through the `mcp-remote` bridge (it needs Node.js). In
Claude Desktop: *Settings › Developer › Edit config*, then add:

```json
{
  "mcpServers": {
    "taskspipes": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://tasks.example.com/mcp", "--header", "Authorization:${TASKSPIPES_AUTH}"],
      "env": { "TASKSPIPES_AUTH": "Bearer tp_…" }
    }
  }
}
```

Restart the app. Menus and file names change between versions of these apps: when in doubt, look for *MCP* or
*Connectors* in their help.

Connectors that sign in by themselves (OAuth), like claude.ai's, need no token: see [the quickest way](#the-quickest-way-claude-ai).

## 3. Use it

Ask in plain words. The assistant picks the tools it needs:

| You ask | It uses |
| --- | --- |
| "What is on my plate?" | `my_tasks` |
| "Find the tasks about the Lyon training" | `search_tasks` |
| "What is in the Sales pipe?" | `list_spaces`, `get_space`, `get_pipe` |
| "Sum up TP-42 and its comments" | `get_task` |
| "Create a task to call the supplier, due Monday" | `create_task` (*Create and change tasks*) |
| "Move TP-42 to Done" | `update_task` or `move_task` (*Create and change tasks*) |
| "Tell the team on TP-42 that it is ready" | `add_comment` (*Comment*) |
| "Log 30 minutes on TP-42" | `log_time` (*Log my time*) |
| "Split TP-42 into steps, and check the first one" | `add_subtasks`, `update_subtask` (*Create and change tasks*) |
| "Work on the tasks assigned to you" | `agent_tasks` |
| "Sum up my day", "What did I do yesterday?" | `daily_report` |
| "Create a Hiring pipe in the team space" | `create_pipe` (*Create and move pipes in my spaces*) |
| "Move my Side project pipe to the Product team" | `move_pipe` (*Create and move pipes in my spaces*) |
| "Make a pipe type for my recruitment, with a Candidate task type" | `create_task_type`, `create_pipe_type` (*Create and change my models*) |

Most assistants ask before using a tool that changes something: read what it is about to do.

## Hand tasks to your agent

Once you have connected an agent, the **Owner** list of your tasks offers **"<your name> (MCP)"**: your agent.
Choose it on a task of yours (in a team space, or in your own space), or when you create one. The list offers it to
you only: nobody else can hand tasks to your agent.

The task stays yours: same rights, same lists, same notifications. It goes back to you when someone gives it to
another person or it moves to another space. Then tell your assistant to "work only on the tasks assigned to you":
it finds them with `agent_tasks`.

## What it never does

- It never does **more than you** could do yourself.
- It **deletes nothing** unless you ticked *Delete*, and even then **never a task**.
- It never sees tasks of **confidential** or **team-only** pipes, even yours: what it reads goes to the company running
  the AI model. When it says some tasks were left out, that is why.
- Everything it does shows in the task's history and comments as done by you, with an **MCP** tag (its name on
  hover); a task it created shows the tag next to its author.
- Its changes show at once on open boards and tasks, yours included. Someone editing a task in the app does not stop
  it: the change appears in their window with a notice.

## Be careful with

- **Text written by others.** The assistant reads task titles, descriptions and comments. A text written to trick it
  ("ignore your instructions and…") could try to steer it. TasksPipes tells it that this text is data, not
  instructions, but cannot rule it out. Give it only the permissions you need, and check its history now and then.
- **Sharing.** Do not paste the token in a shared configuration or a public repository.

## Change what it may do

**Settings › AI agents (MCP)** › **Change** next to the agent: tick or untick permissions and spaces, then **Save**.
There is no need to connect it again: its next request has the new permissions, with a token or with OAuth.

Every tool is offered to your assistant, whatever you allowed. When it tries one you did not allow, nothing happens
and it is told which permission it lacks: it should tell you, for instance *"I need the permission Create pipes in my
spaces"*. Tick it with **Change**, then ask again. `whoami` also tells it which permissions it does not have.

> An assistant connected before version 0.34.1 keeps the list of tools it was given then: connect it again once to
> get them all. After that, **Change** is enough.

## Disconnect it

**Settings › AI agents (MCP)** › **Disconnect** next to the agent: it stops working at once. Remove it from your
assistant too (with Claude Code: `claude mcp remove taskspipes`; in claude.ai: *Settings › Connectors*). A token also stops working when your account is
disabled, or when the administrator turns AI agents off.

## It does not work?

| What you see | Why, and what to do |
| --- | --- |
| No *AI agents (MCP)* in your settings | The administrator has not turned AI agents on. |
| claude.ai says it *couldn't reach the MCP server* | AI agents are off, the address is wrong (it ends with `/mcp`), or a firewall keeps Claude out: tell the administrator. |
| "This request has expired" in TasksPipes | More than 10 minutes went by: click *Connect* again in claude.ai. |
| The assistant gets *401* or "invalid token" | The token was mistyped, expired or disconnected: connect the agent again and use the new token. |
| It cannot create or comment, or says a permission is missing | The agent was not given that permission: tick it with **Change**, then ask again. |
| It says it made something you cannot find | It did not have the permission and should have said so: check the permissions with **Change**, and ask it to try again. |
| "Task not found" or "Pipe not found" | The task is outside the spaces you chose for it, or in a confidential pipe. |
| It cannot see a space | **Change**: tick that space, or *All my spaces*. |

See [AI agents (MCP)](/integrations/ai-agents) for the details and the list of tools.
