---
title: From CSV or Excel
description: Move tasks from a spreadsheet, or from a tool without its own importer, to TasksPipes: how to name the columns of a CSV file or an Excel workbook.
---

For a spreadsheet, or a tool that is not in the list but exports one. See
[how a migration works](/migration/overview) for what is common to every source.

## Prepare the file

- A **CSV** file, or an **Excel workbook** (`.xlsx`): each sheet becomes a pipe.
- The **first line names the columns**. Only the title is required.
- The names below are recognised in the languages of TasksPipes, as are the usual words of other tools.

| Column | Names recognised, for example |
| --- | --- |
| Title | *Title*, *Name*, *Task*, *Summary* |
| Column of the pipe | *Status*, *List*, *Stage*, *State* |
| Owner | *Assignee*, *Owner*, *Assigned to*: a name or an e-mail |
| Due and start dates | *Due date*, *Deadline*; *Start date* |
| Priority, points | *Priority*; *Points*, *Story points* |
| Labels | *Labels*, *Tags*: separated by commas or semicolons |
| Sub-tasks | *Sub-tasks*, *Checklist*: one per line, `[x]` for those done |
| Description | *Description*, *Notes* |
| Id | *ID*, *Key* |

Any other column becomes a field.

## Then

Open the space, choose **Migrate from… › CSV / Excel** and the file, and check the plan.

- To import the file again without duplicates, keep its **name** and those of its sheets. With an **id** column, a task is
  then recognised even if its title changed; without one, it is known by its title and description.
- Lines without a status go to the first column; lines without a title are left out.
- A file has neither comments nor attachments.

To add tasks to one pipe, checking each line, use [Import](/guide/import-export#importing-tasks) on the pipe's page.
