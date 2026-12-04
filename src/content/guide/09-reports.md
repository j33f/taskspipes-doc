---
title: Time and reports
description: Time each task spends in each step, lead time, daily activity and weekly time reports in TasksPipes, shown in the app, sent by e-mail and published to Outline.
---

## Time per step

Each task shows how long it spent in each column (and in incoming buckets), the step it is in and for how long, its
lead time (creation to done) and the time it was worked on. It is computed from the history.

## Daily activity

*Reports* on a pipe shows, for any day (from the day before at the report hour to that day at the report hour): tasks
new in the pipe, started, done, blocked, dropped, and those still in progress or blocked at the end.

## My daily report

The **My daily report** button of *My dashboard* and *My tasks* (or **Settings › My daily report**, *See my
report*) gives what *you* did during a day, across every pipe, grouped by team (or personal
space) then by pipe: tasks created or accepted, started, done, blocked, dropped, and those you worked on still in
progress or blocked at the end. What your [AI agent](/integrations/ai-agents) did for you over MCP is marked
**via AI**, and the summary counts both. The report opens on the day in progress; any other day can be picked.

### Sum up my day

Once an administrator has [connected an AI](/guide/administration#settings), **Sum up my day** asks it for a summary
of the day shown that a manager can read: a few factual bullets per pipe — what was achieved, what is under way, what
is blocked — drawn from the tasks' titles and the start of their descriptions, your AI agent's work included. It is
asked only when you click (each summary is a call to the AI), and confidential pipes never reach it. A day with only confidential
pipes offers no summary. If the AI answers nothing, an error says so: a model that reasons first may spend all its
tokens doing so; choose a lower effort or another model in the administration.

Without an AI on your instance, your [AI agent](/integrations/ai-agents) can do it: ask it to *"sum up my day"*. It
reads the report with the `daily_report` tool — never confidential pipes, nor spaces you did not give it.

Choose where it goes, every day at the report hour when you did something:

- **by e-mail**;
- and/or **to an address of yours**: signed JSON, or a message for a Slack, Mattermost, Microsoft Teams or Discord
  channel — see [Webhooks](/integrations/webhooks#my-daily-report). *Test* sends it at once, and the settings show how
  the last sending went.

With an AI on your instance, the report sent by e-mail or to an address opens with that summary, then lists the
tasks. If the AI fails, the report goes out all the same, without it.

Confidential pipes stay in the app: an address only gets how many of their tasks moved.

### In Outline

*Publish it in Outline* adds your report to [Outline](https://www.getoutline.com), with your own Outline account
(*Connect with Outline*, or an API key), in a collection or under a document whose address you paste. Reports are
filed by year, then quarter — `2026 › Q4` — and you choose the kind of document:

- **one document per day of yours**: `2026-12-11-jeff-vial`;
- **one document per day, shared** with everyone who publishes to the same place: `2026-12-11`, headed *Activity
  report of 11 December 2026*. The first report of the day creates it; each next one is added below, as a section
  under the person's name.

With an AI on your instance, your section opens with the [summary](#sum-up-my-day), then lists the tasks.
Confidential pipes are left out altogether. If Outline refuses your account, publishing stops: the settings say so,
and you get an e-mail.

## Weekly time

Development and R&D pipes also get a weekly report, over a week ending on Friday: the time tasks spent in progress and
blocked per task type, the tasks done, those that took the most time, and the **time logged by hand**, per person and
per task, against estimates.

## By e-mail

Members of a pipe's space can have its daily report sent every day at the report hour, and the weekly report every
Friday. Each member gets it in their language; a day without activity sends nothing.

## In Outline

Reports can be published to [Outline](https://www.getoutline.com) as documents — headings, task lists linking back to
TasksPipes, tables — each one a child of a **parent document**.

- **By hand**: *Publish to Outline* in the daily activity, the weekly time report or a closed sprint's report. It is
  published with your own Outline account, under the pipe's parent document or any document you pick (search, or
  paste its address). Available to Outline accounts.
- **Automatically**: in *Reports* › *In Outline*, a member of the space chooses the parent document, checks what to
  publish, and gives an Outline account to publish with — **Connect with Outline** (when the instance is connected
  to Outline with OAuth: Outline asks you to authorize TasksPipes) or an **Outline API key** (Outline › Settings ›
  API). What can be published:
  - the daily activity, every day at the report hour (days with activity only);
  - the weekly time report, every Friday at the report hour (development pipes) — under its **own document** if you
    choose one, else under the parent;
  - each sprint's report when it closes (pipes in sprints).

  A connected account belongs to the pipe: TasksPipes renews it by itself and keeps it alive when unused, whether or
  not you stay signed in; revoking TasksPipes in Outline stops it like a refused key, and connecting again starts it
  again. Reports are published as the key's Outline account, even when nobody is signed in, in the language of the member
  who set it up. The key is stored encrypted and never shown again; leave the field empty to keep it when changing
  other settings. Other members can turn the reports on or off, but publishing under other documents takes their own
  key. The key stops publishing when the member who gave it leaves the space or their account is closed; the settings
  say so, and another member's key starts it again. When Outline cannot be reached or fails on its side, the pipe is tried again every 10 minutes until midnight,
  without publishing the same report twice. If Outline refuses the key (revoked or expired), publishing stops, the
  settings say why, and the member who gave it is told by e-mail; a new key starts it again.

The report hour (18:00 by default) and time zone are set by the instance.
