---
title: From Trello
description: Move your Trello boards to TasksPipes, by connection or export file: the steps, what each thing becomes, and what is not brought.
---

Boards come with their open lists and cards, checklists, comments and attachments. See [how a migration
works](/migration/overview) for what is common to every tool.

## With the connection

1. In TasksPipes, open the space, then **Migrate from… › Trello** and the *Connection* tab.
2. Open `trello.com/power-ups/admin`, create a Power-Up of your own (its name does not matter), then **API key**.
3. Copy the **API key**, then follow the **Token** link next to it, allow the access and copy the **token**.
4. Paste both in TasksPipes, and choose your boards.

## With an export file

1. In Trello, open the board's menu, then **Print, export and share › Export as JSON**.
2. Choose the file in TasksPipes. One file holds one board.

Files stored by Trello stay links: only the connection copies them. An export holds the board's latest comments, up to
1,000; the connection brings them all.

## What becomes what

| In Trello | In TasksPipes |
| --- | --- |
| Board | Pipe |
| List | Column |
| Card | Task |
| Member | Owner; the others are named in the description |
| Checklist item | Sub-task |
| Label | Label (its color's name when it has none) |
| Custom field | Field |
| Due and start dates | Due and start dates |
| Comment | Comment, with its author and date |

## Good to know

- Archived cards, and the cards of archived lists, are left out.
- Trello gives no e-mail address: people are matched by name.

## Not brought

- Archived cards and lists
- Automations (Butler) and Power-Ups
- Votes, stickers and covers
- The board's activity
