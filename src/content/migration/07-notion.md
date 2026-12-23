---
title: From Notion
description: Move your Notion databases to TasksPipes, by connection or export file: the steps, what each thing becomes, and what is not brought.
---

Databases come with their pages as tasks: properties, content, relations, comments and files. See [how a migration
works](/migration/overview) for what is common to every tool.

## With the connection

1. In TasksPipes, open the space, then **Migrate from… › Notion** and the *Connection* tab.
2. Open `notion.so/my-integrations` and create an **internal connection** that reads content, comments and users with
   their e-mails. Copy its token.
3. Share each database with it: **••• › Connections**.
4. Paste the token in TasksPipes, and choose your databases.

## With an export file

1. In Notion, open the database as a full page, then **••• › Export › Markdown & CSV**, with its subpages.
2. Choose the zip as it is (up to 25 MB), or the CSV of one database.

The export brings the content of the pages, but neither their files nor their comments. The types of the properties
are not in it: they are told from their names and values.

## What becomes what

| In Notion | In TasksPipes |
| --- | --- |
| Database | Pipe |
| Page of a database | Task, its content as the description |
| Status property | Columns; or any other list, if you prefer |
| Person property | Owner, from the one named *Assignee* or *Owner* |
| Date property | Due date, from the one named *Due date* or *Deadline*; a range gives the start date too |
| *Tags*, *Priority*, *Story points* | Labels, priority, points |
| *Blocked by* and *Blocking* relations | Dependencies |
| Other relations, sub-items | Related tasks |
| Other properties | Fields; formulas and rollups keep their result |

## Good to know

- Notion allows 180 requests per minute on most plans, two or more per page: 1,000 pages take about 12 minutes to
  read.
- Page content becomes Markdown: callouts are quotes, columns follow one another.

## Not brought

- Pages outside a database
- Resolved comments, and those on a passage of a page
- Views, templates and automations
