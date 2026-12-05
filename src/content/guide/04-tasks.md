---
title: Tasks
description: Everything about a task: owner, sub-tasks, editing together, priority and labels, mentions, dependencies and related tasks, recurring tasks, estimates and logged time, type changes and history.
---

## The essentials

- **Right-click menu** — right-click a task's card on a board or its row in a list (or press the keyboard's menu key
  on a card): open it, change its column, priority or owner (your own AI agent too), move it to another pipe of its
  space, or delete it. Members of the task's space see all of it; others can open the task.
- **Owner** — a task in a personal space belongs to its holder; to hand it to someone, send it to their
  [incoming](/guide/incoming). In a team space, the owner is chosen among the team's members.
- **Due date**, **description** (Markdown, with a preview) and the **fields** of its task type.
- **Ctrl + Enter** (**⌘ + Enter** on a Mac) saves what you are editing — the description, a comment, a dialog —
  wherever there is a *Save* button.
- **Sub-tasks** — a checklist inside the task. Paste several lines to add several items, rename, reorder by drag and
  drop; progress shows on cards.
- **Outline document** — search documents or paste a URL to link one, or create an Outline document from the task.
- **History** — every change is recorded with the state before and after (place, column, owner, due date, document,
  fields, files, checked items) and its comment. What was done by an AI agent shows an **MCP** tag next to the
  person's name; what was done through an access token shows *via* its name.
- **Deleting** — members of a task's space can delete it from its right-click menu, after a confirmation. It is for
  good: its history, comments, sub-tasks, files, logged time and dependencies go with it. To keep a trace, move it to
  *Dropped* instead. AI agents never delete a task.

## AI assistant

Once an administrator has [connected an AI](/guide/administration#settings), a task's page offers **Assistant** to
whoever may edit it — not in confidential or team-reserved pipes. The assistant reads the title, description,
fields, sub-tasks and last 40 comments, and proposes a clearer **title**, a complete **description** and values for
the **fields** of the task's type (never people or files). It does not invent facts: what is missing goes in a note.
When the task clearly is of another kind, it proposes another **type** among those of its pipe — then no fields.

The proposal shows next to what is there. Tick what to keep, then **Apply** — one change, in the history as usual —
or **Ask again**. Nothing changes until then.

**Answer its questions** asks the assistant what is missing or vague: at most six questions, each with the answers it
guesses, **Other** (free text) and **Let's discuss it** — a short discussion with the assistant about the task. Then
**Complete the task with my answers**: a new proposal uses what you answered and discussed, shown and applied the same
way. Answers and discussion stay in that window.

**Rephrase**, under a description being written — a new task's or while editing one — asks the AI for a clearer
version once there is a title and a few sentences. It keeps every fact, link and mention and invents nothing; the
version shows below the editor: **Use this version** or **Keep mine**. When creating a task in a pipe, tick **Improve
it with the AI once created** to open the assistant on it right away.

It follows general rules, then those of the pipe's type and of the task's type ([models](/guide/models) can set
them). Built in: development pipes get short, assertive titles that keep the decisions of the comments; user stories
get *As a… / I want… / So that…* and acceptance criteria (*Given… When… Then…*); bugs get the observed and expected
behaviour and numbered steps to reproduce. Each person can ask it 30 times an hour.

## Editing together

Boards and open tasks follow what the others do as it happens, with no reloading — including what your own AI
agent does in your name. A card someone else moves glides to its new column before your eyes.

- **One person edits a task at a time.** Opening a task you may change takes it: the others who open it see
  **"Opened by <name>"** and read it (they can still comment) until you close it.
- **Claim editing** asks the person editing it to hand it over. They see who asks, with **OK** (what they were typing
  is saved first) and **Refuse**. Without an answer within **30 seconds**, the task goes to you.
- A task is released when its window closes, or about a minute and a half after its page stopped answering (tab
  closed, computer asleep).
- AI agents and access tokens are not stopped by an open task: their change shows at once in the window, with a
  notice saying who made it.

## Priority, points and labels

- **Priority**: *urgent*, *high*, *medium*, *low* or none, shown as a colored flag on cards and lists.
- **Points**: the complexity of a task, on the planning poker scale — 0, 1, 2, 3, 5, 8, 13, 21, 40, 100 — or none.
  Cards show them in a small badge; once a task of a pipe has points, each column's header adds up those shown. In
  pipes that work in [sprints](/guide/sprints), they also make the velocity and the burndowns.
- **Labels** belong to a space (*a space's page › Labels*): a name and a color. Members of the space manage them; a
  task gets labels of its space only, and loses them when it is sent to another space.

Pipes, *My tasks* and the search filter by label and priority; pipes by points too.

## Mentions

Type `@` in a comment, a description or a refusal reason to mention someone — also while creating a task: only people
who can open the task (or will, once it is made there) are suggested. The person mentioned is told at once in the app, and by e-mail if they are not in the app then.

## Dependencies

A task can **wait for** other tasks (*Dependencies › Add a task it waits for*), from any space or pipe, among those you
can open; loops are refused.

- While one of them is not done (or dropped), the task shows **Blocked**, and its page lists the tasks it blocks.
- Moving a blocked task on asks for confirmation, and is noted in its history.
- Once the last one is finished, the task's owner and author are told.
- A linked task someone cannot open shows them only its title and owner; a confidential one shows as *Task not
  accessible*.

Two tasks can also simply be **related**, neither waiting for the other (*Dependencies › Related to › Add a related
task*): the link shows on both tasks, blocks nothing and tells no one. Anyone who may edit either task can remove it.

## Recurring tasks

**Repeat** makes a new task on each date of a rule:

- every *n* days;
- every *n* weeks, on chosen days;
- every *n* months, on a day of the month, on the first, second, third, fourth or last weekday (*the first Monday*),
  or on the last business day;
- every *n* years, on the task's date;

until an optional end date. **At fixed dates**, each task is made on its date or some days ahead (up to 90);
**once the previous one is done**, the next one is made as soon as it is finished. Each new task copies the latest one
— title, description, type, fields, owner, document, labels, priority, estimate and sub-tasks (unchecked).

## Estimate and logged time

A task's *Time* section holds its **estimate** (typed as `2h30`, `1.5` or `45min`) and the **time logged** by hand —
who, which day (up to 90 days back), how long, an optional note — with the total against the estimate. Each person
logs their own time; an entry is changed by its author and deleted by its author or an admin of the team. Logged time
counts in the [weekly report](/guide/reports) and exports.

## Changing the type of a task

In a pipe, a task's page turns it into any type the pipe offers. When accepting a task from an incoming, it can be
turned into a type of the chosen pipe. Fields both types share are kept.
