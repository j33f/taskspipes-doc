---
title: From monday.com
description: Move your monday.com boards to TasksPipes, by connection or export file: the steps, what each thing becomes, and what is not brought.
---

Boards come with their groups, columns, sub-items, updates and files. See [how a migration works](/migration/overview)
for what is common to every tool.

## With the connection

1. In TasksPipes, open the space, then **Migrate from… › monday.com** and the *Connection* tab.
2. In monday.com, click your picture, then **Developers › API token › Show**, and copy your personal token.
3. Paste it in TasksPipes, and choose your boards.

## With an export file

1. In monday.com, open the board's menu, then **More actions › Export board to Excel**, with its updates or its
   sub-items.
2. Choose the `.xlsx` file in TasksPipes.

The export holds no files, and its columns are recognised by their name only. Import a board either by file or by the
connection, not both.

## What becomes what

| In monday.com | In TasksPipes |
| --- | --- |
| Board | Pipe |
| Status column | Columns of the pipe |
| Group | Field, or the columns if you prefer |
| Item | Task |
| Sub-item | Sub-task |
| People column | Owner; the others are kept in a field |
| Date or timeline column | Due and start dates |
| Tags | Labels |
| Dependency column | Dependency |
| Connected items | Related tasks, when their board is brought too |
| Update and its replies | Comments |
| Other columns | Fields |

## Good to know

- monday.com limits the requests per day (200 on its free plan, 1,000 on Basic and Standard): 50 items are read per
  request, and each file copied takes one more.
- Columns named *Priority*, *Story points*, *Start date* or *Description* fill those of the task.

## Not brought

Boards with several levels of sub-items, monday docs and item descriptions, board updates, automations and the
activity log.
