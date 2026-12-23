---
title: How a migration works
description: Bring whole projects from Trello, Jira, Asana, monday.com, ClickUp, Notion, Linear, Todoist, Wrike, Microsoft Planner or a spreadsheet into TasksPipes: by file or connection, what comes along, large volumes, and running it again without duplicates.
---

**Migrate from…**, on a space's page, brings whole projects from another tool, in several pipes at once. Every member
of the space can use it. Nothing is imported before you have checked where everything goes.

| From | Connection | Export file |
| --- | --- | --- |
| [Trello](/migration/trello) | Yes | JSON |
| [Jira](/migration/jira) | Yes | CSV |
| [Asana](/migration/asana) | Yes | CSV |
| [monday.com](/migration/monday) | Yes | Excel |
| [ClickUp](/migration/clickup) | Yes | CSV |
| [Notion](/migration/notion) | Yes | Zip or CSV |
| [Linear](/migration/linear) | Yes | CSV |
| [Todoist](/migration/todoist) | Yes | CSV |
| [Wrike](/migration/wrike) | Yes | Excel |
| [Microsoft Planner](/migration/microsoft-planner) | Yes | Excel |
| [CSV or Excel](/migration/spreadsheet) | — | CSV or Excel |

## File or connection?

- The **connection** reads the tool directly, with a token you create there. It brings the most: comments, attachments
  and links between tasks.
- The **export file** needs no token, and suits a tool you can no longer connect to. Most exports leave out comments and
  attachments.

The token is used for this migration only: it stays in your page, is sent with each step that needs it, and is never
saved nor written in the logs. Revoke it in the other tool once you are done.

## The steps

1. Open the space, then **Migrate from…**, and choose the tool.
2. Give its export file, or connect and choose the projects (50 at most at a time).
3. **Check the plan.** For each project:
   - it goes to a **new pipe** or to one you have;
   - a new pipe **copies the tool's columns and fields** (a private model of yours, made for it), or uses a model you
     may use;
   - each status is matched to a column, and each field to a field, to labels, to the description or to nothing.
4. **Match the people** to the members of the space. They are suggested by e-mail, then by name.
5. Start the import.

## What comes along

Title, description, status, owner, start and due dates, priority, points, labels, checklists as sub-tasks, custom fields,
comments with their author and date, and attachments. Files the tool stores are copied when you use the connection and the
task type has a file field, within the instance's size limit; otherwise they are listed as links.

A task whose owner matches no member waits without an owner, their name noted in its description. To keep the owners,
invite people to the space first.

## Large projects

The import runs in the background, up to 50,000 tasks, with a progress bar: you can close the window. If it is stopped,
fails or the server restarts, open it again under *Earlier migrations* and resume it. Its report lists the tasks that
could not be imported.

Reading takes time with tools that limit the requests: each tool's page says how much.

## Running it again

Every task remembers where it came from. Migrate the same project again, and only what is new is added: a task already
brought is **not updated**, neither here nor in the other tool. The pipe it went to the first time is proposed.

So you can try with one project, have the team look at it, then bring the rest. A finished migration leaves the list
after 30 days; its tasks are still recognised.
