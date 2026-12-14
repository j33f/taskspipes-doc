---
title: Zapier and Make
description: Connect TasksPipes to thousands of apps with Zapier and Make: start a Zap or scenario on a pipe's events, create, change, move, comment and find tasks.
---

TasksPipes has an app for [Zapier](https://zapier.com) and one for [Make](https://www.make.com). Both connect with
your instance's address and an access token, and act with your rights. Like the [n8n node](/integrations/n8n), they
run on [webhooks](/integrations/webhooks) and the [API](/integrations/api).

## Triggers

- **New pipe event** (Zapier) / **Watch Pipe Events** (Make) — instant. It fires when tasks of a pipe are created,
  moved, given an owner, commented or done, or when a sprint starts or closes.
  - Turning the Zap or scenario on makes the pipe's webhook; turning it off deletes it.
  - Zapier checks every delivery's signature and drops a wrong one.
  - Make relies on its secret webhook address: its custom apps cannot check the signature.
- **New task to do** / **Watch My Tasks to Do** — a task appears among your tasks to do. Checked every few minutes.

## Actions and searches

- **Create a task** in a pipe, with its description, column, dates, priority, points, estimate, owner and task type.
- **Update a task** — its title, status or any of those fields; the others stay as they are.
- **Move a task** to another pipe, in its first column or the one given.
- **Add a comment** to a task.
- **Find a task** by words, field values or number (TP-123). Make also has **Get a Task**, by its ID.

Pipes are chosen from a list of the pipes of your spaces. Columns and task types are given by their ID, owners by
people's IDs: the API's `GET /pipes/{id}` and `GET /spaces/{id}` list them.

## Connection

- **TasksPipes address** — your instance, e.g. `https://tasks.example.com`.
- **Access token** — in **Settings › Access tokens**, a token with the **read and write** scope.
  - The trigger needs you to be a member of the pipe's space.
  - Confidential and team-only pipes have no webhooks, so no trigger.

The instance must be reachable by Zapier or Make over https, and their webhook addresses by the instance.

## Installing

The apps' sources are in the TasksPipes repository (`integrations/zapier`, `integrations/make`), published by its
maintainers. On a self-hosted instance, use them once published, or deploy your own copy with Zapier's CLI or Make's
app editor, as their READMEs explain.
