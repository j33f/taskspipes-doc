---
title: From Linear
description: Move your Linear teams and projects to TasksPipes, by connection or export file: the steps, what each thing becomes, and what is not brought.
---

Whole teams, or only some projects, come with their cycles, estimates, sub-issues, comments and files. See [how a
migration works](/migration/overview) for what is common to every tool.

## With the connection

1. In TasksPipes, open the space, then **Migrate from… › Linear** and the *Connection* tab.
2. In Linear, open **Settings › Security & access › Personal API keys** and create a key that can read.
3. Paste it in TasksPipes, and choose whole teams or projects.

## With an export file

1. In Linear, open **Settings › Administration › Import / Export › Export data**, or a view's menu › **Export issues
   as CSV**.
2. Choose the file in TasksPipes: it makes one pipe per team.

Comments, relations and files are not in the file.

## What becomes what

| In Linear | In TasksPipes |
| --- | --- |
| Team or project | Pipe |
| Status | Column, by its type in Linear |
| Issue | Task |
| Sub-issue | Sub-task of the task it is under, at any depth |
| Cycle | Sprint |
| Estimate | Points; those of sub-issues add up |
| Priority | Priority |
| Label | Label |
| Blocks, blocked by | Dependency |
| Related, duplicate | Related task |
| Project, milestone | Fields, or labels if you prefer |
| Pull request, design… | Link |

## Good to know

- The cycles of several teams overlap: in a project shared by teams, they are a field.
- An issue of a team and of a project both chosen is brought once.

## Not brought

- Archived and deleted issues
- Documents, initiatives and project updates
- Customer requests and reactions
- The activity
