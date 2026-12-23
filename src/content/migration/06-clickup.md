---
title: From ClickUp
description: Move your ClickUp lists to TasksPipes, by connection or export file: the steps, what each thing becomes, and what is not brought.
---

Lists come with their statuses, sub-tasks, checklists, tracked time, comments and attachments. See [how a migration
works](/migration/overview) for what is common to every tool.

## With the connection

1. In TasksPipes, open the space, then **Migrate from… › ClickUp** and the *Connection* tab.
2. In ClickUp, open **Settings › Apps** and generate your personal API token (it starts with `pk_`).
3. Paste it in TasksPipes, and choose your lists, each shown with its space and folder.

## With an export file

1. In ClickUp, open **Settings › Imports / Exports › Export items** and choose the lists.
2. Choose the CSV file in TasksPipes. The export of a List or Table view is not recognised.

Attachments stay links, dependencies are not in the file, and tracked time does not say whose it is: its total is
noted in the description.

## What becomes what

| In ClickUp | In TasksPipes |
| --- | --- |
| List | Pipe |
| Space and folder | Part of the pipe's name, when several lists share theirs |
| Status | Column |
| Subtask | Sub-task of the task it is under, at any depth |
| Checklist item | Sub-task |
| Assignee | Owner; the others are kept in a field |
| Tag | Label |
| Priority, sprint points, time estimate | Priority, points, estimate |
| Time tracked | Logged time of the matching member |
| Dependency | Dependency |
| Linked task | Related task |
| Custom task type | Task type |
| Custom field | Field |

## Good to know

- ClickUp allows 100 requests per minute up to its Business plan and each task needs two or more: 1,000 tasks take 20
  minutes or more to read.
- A task in several lists comes with its home list.

## Not brought

- Archived lists and tasks
- Docs, chat and whiteboards
- Goals and list descriptions
- Watchers, automations and the activity
