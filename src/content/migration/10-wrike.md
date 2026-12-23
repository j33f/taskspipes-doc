---
title: From Wrike
description: Move your Wrike folders, projects and spaces to TasksPipes, by connection or export file: the steps, what each thing becomes, and what is not brought.
---

Folders, projects and spaces come with those inside them, their workflows, custom fields, tracked time, comments and
files. See [how a migration works](/migration/overview) for what is common to every tool.

## With the connection

1. In TasksPipes, open the space, then **Migrate from… › Wrike** and the *Connection* tab.
2. In Wrike, open **Apps & Integrations › API**, create an app, and get a **permanent access token** from it.
3. Paste it in TasksPipes, and choose your folders, projects or spaces. The data center of your account is found from
   the token.

## With an export file

1. In Wrike, open the folder, project or space, then **••• › Export project to Excel**, with all tasks.
2. Choose the `.xlsx` file in TasksPipes. An older `.xls` must be saved as `.xlsx` first.

Comments, files and the days time was spent on are not in the file. It has no lasting ids: a task renamed or moved
since is brought again.

## What becomes what

| In Wrike | In TasksPipes |
| --- | --- |
| Folder, project or space | Pipe |
| Folder inside it | Field, unless you choose it too |
| Workflow status | Column, by its group (active, deferred, completed, cancelled) |
| Subtask | Sub-task of the task it is under, at any depth |
| Assignee | Owner; the others are kept in a field |
| Importance *High*, *Low* | High, low priority (*Normal* is none) |
| Effort | Estimate |
| Time log | Logged time of the matching member |
| Finish-to-start dependency | Dependency |
| Other dependencies | Related tasks |
| Milestone | Task type |
| Custom field | Field |

## Good to know

- Wrike allows 400 requests per minute, one or two per task: 1,000 tasks take 3 to 6 minutes to read.
- Files stored by Wrike are copied; those of other services stay links.

## Not brought

- How a task repeats, which Wrike does not give
- Descriptions and comments of folders and projects
- Approvals, request forms and blueprints
