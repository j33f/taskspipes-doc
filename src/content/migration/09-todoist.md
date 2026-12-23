---
title: From Todoist
description: Move your Todoist projects to TasksPipes, by connection or export file: the steps, what each thing becomes, and what is not brought.
---

Projects come with their sections, sub-tasks, labels and repeating dates, into a team's space or your personal one.
See [how a migration works](/migration/overview) for what is common to every tool.

## With the connection

1. In TasksPipes, open the space, then **Migrate from… › Todoist** and the *Connection* tab.
2. In Todoist, open **Settings › Integrations › Developer** and copy your API token.
3. Paste it in TasksPipes, and choose your projects. In your personal space, they can also go to a pipe you have, such
   as *Personal*.

## With an export file

1. In Todoist, open the project, then **••• › Import / Export › Export as CSV**.
2. Choose the file in TasksPipes. One file holds one project.

The file has no ids: a task renamed or moved since is brought again. The first date of repeating tasks is not in it
either.

## What becomes what

| In Todoist | In TasksPipes |
| --- | --- |
| Project | Pipe |
| Section | Column |
| Task | Task |
| Sub-task | Sub-task of the task it is under, at any depth |
| Label | Label |
| Date | Due date |
| Date and deadline | Start date and due date |
| Duration | Estimate, when in minutes |
| Priority p1, p2, p3 | Urgent, high, medium (p4, the default, is none) |
| Repeating task | Recurring task, once the previous one is done |
| Comment | Comment, with its files |

## Good to know

- Repetitions are understood in the languages of TasksPipes (*every other monday*, *tous les 15 du mois*…). Otherwise
  the task keeps its date and the words are noted in its description.
- A sub-task does not repeat: the words are kept in its text.

## Not brought

Completed and archived tasks, comments of a project, reminders and filters, the activity and karma.
