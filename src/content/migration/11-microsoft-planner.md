---
title: From Microsoft Planner
description: Move your Microsoft Planner plans to TasksPipes, by connection or export file: the steps, what each thing becomes, and what is not brought.
---

Plans come with their buckets, checklists, labels and links to files. See [how a migration works](/migration/overview)
for what is common to every tool.

## With the connection

1. In TasksPipes, open the space, then **Migrate from… › Microsoft Planner** and the *Connection* tab.
2. Click **Sign in with Microsoft** and use your work or school account. Your organization may ask an administrator to
   approve the access, which is only for reading.
3. Choose your plans: those shared with you, those of your teams and those you have tasks in.

The button is there once the administrator of TasksPipes has [registered an
application](/self-hosting/configuration#microsoft-planner). Without it, copy an access token from [Graph
Explorer](https://developer.microsoft.com/graph/graph-explorer): sign in, allow `Tasks.Read`, `User.ReadBasic.All` and
`Team.ReadBasic.All` under **Modify permissions**, then open the **Access token** tab. It is valid for about an hour.

## With an export file

1. In Planner on the web, open the plan, then **••• › Export plan to Excel**.
2. Choose the `.xlsx` file in TasksPipes. One file holds one plan.

The file has no links to files, and only counts the checklist items done: they are all checked, or none with the count
in the description. Column names in English are recognised; in another language, columns are told by their place, so
check the preview.

## What becomes what

| In Microsoft Planner | In TasksPipes |
| --- | --- |
| Plan | Pipe |
| Bucket | Column |
| Progress | Finished tasks go to a *Completed* column; or progress gives the columns, if you prefer |
| Task | Task |
| Checklist item | Sub-task |
| Assigned people | Owner; the others are kept in a field |
| Label | Label |
| Urgent, important, medium, low | Urgent, high, medium, low priority |
| Attachment | Link |

## Good to know

- People are matched by e-mail address through the connection, by name from the file.

## Not brought

- Comments, which are kept in the group's mailbox
- How a task repeats
- Premium plans (custom fields, dependencies)
