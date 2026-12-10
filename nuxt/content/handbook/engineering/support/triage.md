---
title: "Triage Duty"
---

# Support Triage Duty

## Overview

Triage duty puts one person on first-line watch for incoming support requests. You acknowledge each request promptly, categorize it, and route it to the right department, team, or person.

FlowFuse has no dedicated support team. Instead we run a triage rotation across every team outside Engineering, which spreads the support load, keeps each department close to our users, and gives every request a clear owner. Engineering supplies a second rotating expert to back up the process. We own support as a company, so customers get timely, thoughtful responses and their requests reach the right place quickly.

The goal of triage is not to solve every issue yourself, but to act as a connector and create forward motion.

## How Triage Reflects Our Values

Triage duty is more than an operational practice. It puts FlowFuse's company values into action.

- **Results**

  Triage rewards initiative and outcomes over process. You create momentum for a customer request rather than waiting for the right moment or the right person.

- **Iterative Improvement**

  Triage is a living system. As we learn more about customer needs, volume, and patterns, we change both the process and this handbook.

- **Collaborative Community**

  Rotating triage across the company shares customer ownership, keeps teams connected to real user needs, and lets information flow openly.

- **Constructive Candor**

  Triage relies on clear, respectful communication, whether you are acknowledging a customer, routing a ticket, or escalating internally to keep work moving.

- **Customer Empathy**

  Even when we do not have an answer yet, triage makes sure customers feel heard and acknowledged, and get support with the urgency and care the situation deserves.

Triage exists as a practical extension of how we work together at FlowFuse.

## The Flow: How It Works

### The Schedule

- Each Friday, the Support Coordinator announces the next **Triage Lead** (from non-engineering teams) in `#support-tickets`.
- Rotations last **one week (Monday to Friday)**.
- In parallel, the Engineering Manager assigns a second expert from Engineering each week to help with technical queries.

### The Role

- You are the first set of eyes, not the final owner.
- Your responsibility is to acknowledge, categorize, and route requests so they reach the right place quickly.

You do not need to be an expert, only a connector.

## Where Tickets Come From

- **Live chat** from the website support widget
- **Email** sent to `support@flowfuse.com`

All tickets appear in the [HubSpot Helpdesk](https://app-eu1.hubspot.com/help-desk/26586079/).

## What to Monitor

### HubSpot

Keep the [**Unassigned Triage**](https://app-eu1.hubspot.com/help-desk/26586079/view/236761036/list-view) view open during the day. Without HubSpot access, watch the Slack channel below instead. Pick up any ticket showing 'No owner', even one opened before your triage week, and check that nobody has missed it.
> To note: chatbot tickets skip triage and never appear in Slack. Look for them in HubSpot.

### Slack

New tickets trigger notifications in `#support-tickets`.

> Tip: to get badge notifications, configure the channel's notification settings rather than relying on the bell icon.

Configuration steps:
- Open the Slack channel #support-tickets
- Click on the channel name
- Click on the second icon at the top of the screen (bell icon)
- Choose "All new posts"

## SLA Awareness (Important)

Some customers have response-time SLAs based on their subscription.

You do not enforce SLAs directly as triage lead. You do route and acknowledge tickets quickly enough to protect them.

[Customer Success](/handbook/sales/customer-success/#sla) documents the current SLA definitions and response expectations.

When triaging:

- Watch Enterprise customer tickets especially closely
- Prioritize routing and visibility for time-sensitive issues
- When you cannot tell whether an SLA applies, escalate early in `#support-tickets`

## Severity Guide

Treat a ticket as **urgent** when it involves:

- Production outages or blocked deployments
- Security or data concerns
- Enterprise customers reporting downtime or business impact
- Anything that risks breaching an SLA

When in doubt, escalate rather than waiting.

## Categorization & Routing

Route the Slack message as follows.

| Category | Action |
|--------|-------|
| Sales inquiry | Tag @sales in the Slack thread of the ticket |
| Billing inquiry | Tag @sales in the Slack thread of the ticket |
| Product support (Enterprise) | Tag @engineering in the Slack thread of the ticket |
| Product support (Team) | Tag @engineering in the Slack thread of the ticket |
| Product support (OSS or Community) | Tag @product in the Slack thread of the ticket |
| Spam (e.g. booth design offers) | Comment spam in the Slack thread of the ticket |

## Replying vs Routing

- If you can confidently answer a simple question, or you are part of the team the ticket would route to, reply directly in HubSpot where you have access.
- If the issue needs investigation or follow-up, route it to the appropriate team.

Whoever replies first in HubSpot becomes the ticket owner and receives future notifications for that ticket. You can reassign the owner when that makes sense.

## Ownership After Routing

Once someone replies in HubSpot, or you route the ticket in Slack, ownership sits with that ticket owner or team.

If a ticket stalls after you route it, the owner or owning team carries the follow-up and resolution, not the triage role.

Triage exists to create initial clarity and forward motion, not to monitor or enforce ongoing progress.

## Slack Workflow

Use emoji reactions on ticket notifications in `#support-tickets`:

- Add 👀 `:eyes:` on the main Slack message to tell the team:
  You are on it

- Add ✅ `:white_check_mark:` on the main Slack message to tell the team:
  Someone has dealt with the issue

This keeps the channel readable and avoids unnecessary status messages.

## Vacation & OOO Coverage

The Support Coordinator reviews the rotation against Deel each week and proactively swaps anyone who is out of office.

## Rules of Engagement

- **Do not merge tickets in HubSpot**  
  Merged tickets become unsearchable due to a HubSpot limitation.

- Internal emails may still carry customer requests. Read carefully.
- When unsure, ask in `#support-tickets` or the relevant department channel.

## Handling Spam

Common spam includes booth design offers and unsolicited sales pitches.

For these:

- Click **Mark as spam** in the HubSpot Actions menu, or
- Delete the ticket
