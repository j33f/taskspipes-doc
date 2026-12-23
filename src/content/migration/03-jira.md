---
title: From Jira
description: Move your Jira projects to TasksPipes, by connection or export file: the steps, what each thing becomes, and what is not brought.
---

Projects come from Jira Cloud or Jira Data Center, with their issue types, sprints, story points and links. See [how a
migration works](/migration/overview) for what is common to every tool.

## With the connection

1. In TasksPipes, open the space, then **Migrate from… › Jira** and the *Connection* tab.
2. **Jira Cloud**: at `id.atlassian.com`, open **Security › API tokens** and create a token *without scopes*. Give
   TasksPipes your site's address (`example.atlassian.net`), your e-mail and the token.
3. **Jira Data Center**: give its address (https) and a personal access token from your profile, without an e-mail.
4. If you want only part of the issues, add a **JQL query**.
5. Choose your projects.

## With an export file

1. In Jira, open the search of issues, then **Export › CSV (all fields)**.
2. Jira exports 1,000 issues at a time: import the files one after the other, into the same pipe.

The export does not date the sprints: their name becomes a field. A sub-task whose parent is in another file becomes a
task.

## What becomes what

| In Jira | In TasksPipes |
| --- | --- |
| Project | Pipe |
| Status | Column |
| Issue type | Task type |
| Epic | Task related to its issues, and named in a field of theirs |
| Sub-task | Sub-task of its parent |
| Sprint | Sprint, by the connection |
| Story points | Points, rounded up to the scale |
| Original estimate | Estimate |
| “Blocks” link | Dependency |
| Other links | Related tasks |
| Component | Label |
| Key, reporter, fix versions, custom fields | Fields |

## Good to know

- A Jira Data Center on an internal network is refused unless the administrator sets
  [`MIGRATION_ALLOW_PRIVATE`](/self-hosting/configuration#everything-else).
- Closed sprints count for the velocity, without a day-by-day burndown.
- Issues are known by their key: do not migrate two Jira sites that use the same project key into the same space.

## Not brought

- Work logs
- Watchers and votes
- The history of issues
- Workflows, automations and permissions
