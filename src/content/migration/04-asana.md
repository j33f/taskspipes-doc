---
title: From Asana
description: Move your Asana projects to TasksPipes, by connection or export file: the steps, what each thing becomes, and what is not brought.
---

Projects come with their sections, sub-tasks, custom fields, comments and attachments. See [how a migration
works](/migration/overview) for what is common to every tool.

## With the connection

1. In TasksPipes, open the space, then **Migrate from… › Asana** and the *Connection* tab.
2. Open `app.asana.com/0/my-apps` and create a **personal access token**.
3. Paste it in TasksPipes, and choose your projects.

## With an export file

1. In Asana, open the project's menu, then **Export › CSV**.
2. Choose the file in TasksPipes. One file holds one project; the column names must be in English.

The file holds neither comments nor attachments, and names parents and dependencies by their title only: when several
tasks share it, the closest one above is taken.

## What becomes what

| In Asana | In TasksPipes |
| --- | --- |
| Project | Pipe |
| Section | Column |
| Completed task | Task in the done column; its section is kept in a field |
| Subtask | Sub-task of the task it is under, at any depth |
| Assignee | Owner |
| Tag | Label |
| Dependency | Dependency |
| Custom field | Field; *Priority*, *Story points* and *Estimated time* fill those of the task |
| Milestone, approval, custom type | Task type |
| Comment | Comment, with its author and date |

## Good to know

- Asana limits the requests per minute (150 on its free plan) and each task needs two or more: a large project takes a
  while to read.
- A task in several of the chosen projects is imported once, in the first.
- Subtasks that are in the project themselves become related tasks, as do those past 200.

## Not brought

- Followers and likes
- Project briefs and status updates
- Portfolios, goals and rules
- The history
