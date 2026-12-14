---
title: "Project Management"
---

# Project Management

## Overview

Engineering at FlowFuse operates through a small set of intentional weekly rhythms.

These rhythms help us:

* surface what matters
* align on shared understanding
* commit to work realistically
* support engineers as they execute

Meetings, boards, and labels exist to support this workflow, not replace judgment or collaboration.

## TL;DR

* Clear weekly rhythms guide engineering work, not ad hoc urgency.
* The Monday engineering meeting is the highest-level forum for alignment and discussion.
* Sprint planning (Friday) is where we commit to already-prioritized work and assign timeboxes.
* Each engineer commits to 24 hours of timeboxed work per sprint.
* Issue labels make work visible and sprint-ready; anything in a sprint must be fully labeled.
* We are async-first, but pragmatic about using sync time when it helps.

## Cadence

Engineering work follows a consistent weekly cadence that creates alignment and focus.

Two core meetings anchor that cadence:

* the Monday Engineering Meeting
* Sprint Planning on Friday

## Product Conversations Feed the Cadence

Before engineering commits to work, two product conversations decide what that work is. They are deliberately separate (see [Product Methodology](/handbook/engineering/product/methodology/)):

* **Outcome to Solution** (discovery): settles *what* to build and *why*. Product brings the outcome; product and engineering choose the solution and any spikes worth running to build confidence. Held ad hoc, per outcome.
* **Refinement** (delivery): settles *how* to build the chosen solution. Engineering owns it, and it produces the story breakdown, technical path, acceptance criteria, and estimates.

Refinement assumes we have already chosen the solution and considered its riskiest assumptions. If a refinement reopens whether we are building the right thing, that work belongs back in an Outcome to Solution conversation. Refinement also proposes a tentative order of operations across sprints, aligned to how product needs the work delivered. Those refined, estimated stories and tasks, and that sequence, are what [sprint planning](#sprint-planning-friday) then concludes and commits.

## Weekly Engineering Meeting (Monday)

The Monday engineering meeting is the highest-level forum for alignment and discussion.

It is dedicated engineering time to talk through what is top of mind for the team, share context, and surface concerns that need collective attention.

This meeting is not about status or reporting. It exists so the team starts the week on the same page.

Notes and the agenda live in a running Google Doc that we share with the team.

### Agenda & Preparation

The meeting follows a lightweight, repeatable agenda inspired by the Bloom meeting format, typically including:

* headlines
* goals
* issues to discuss
* follow-ups or todos

Before the meeting:

* add the topics you want to discuss to the issues list in the agenda document
* give each topic enough context for others to understand why it matters

This keeps the agenda on real concerns, not just the loudest voices.

### Issue Selection & Discussion

At the start of the meeting:

* we vote on which issues to discuss
* we take them in order, most votes first

This makes priority explicit and shared.

### Timeboxing & Carryover

* We timebox every agenda item.
* When time expires, discussion stops.
* Unfinished topics carry over to the next meeting.

This keeps the meeting focused and protects collective time.

## Sprint Planning (Friday)

Sprint planning runs for one hour each week, usually on Friday (or the last business day of the week when a holiday falls there).

This is where engineering commits to work.

Sprint planning has two goals:

1. Close the sprint that is finishing
2. Commit work for the sprint that begins the next business day

### Closing the Current Sprint

We review:

* what we completed
* what we did not
* whether any work is overflowing into the next sprint

We update the project board to reflect reality. This is about accuracy and learning, not blame.

## Milestones

We use milestones to group work into larger releases. Milestone numbers correspond to the FlowFuse release number.

### Creating Milestones

Create milestones with the `generate-milestone` script from the `flowfuse/admin` repository, which keeps them consistent across repositories.

To create a new milestone:

* Modify the `MILESTONES` array in the `generate-milestone` script to include the new milestone number
* The array contains a milestone number and the release date in the format `("<milestone number> <release date>")`
* Remove milestones from the array that are already closed or shipped
* Run the `generate-milestone` script

```bash
./generate-milestone
```

### Closing Milestones

When we ship a milestone, close it in every repository with the `Close Milestones` GitHub Action in the `flowfuse/admin` repository.

The action closes a milestone only when every one of its issues, across every repository, is closed. Any open issue linked to the milestone keeps it open.

You trigger the action manually. To close a milestone:

* Open the [`Close Milestones`](https://github.com/FlowFuse/admin/actions/workflows/close-milestones.yml) workflow in the `flowfuse/admin` repository
* Click the `Run workflow` button
* Deselect the `Run in dry-run mode` checkbox
* Press the `Run workflow` button

## Development Board

We use a GitHub Project board to make work visible and to reflect sprint reality.

The board shows what work is in progress, what is blocked, and what has shipped.

We update it during sprint planning and throughout the week as work progresses.

### Prioritization Happens Outside Sprint Planning

Sprint planning is not a prioritization meeting.

Prioritization happens elsewhere, in conversations involving:

* Product
* Engineering Management
* the CTO

Sprint planning assumes those conversations have already happened.

If new priorities surface during sprint planning, handle them outside the meeting and bring them back later.

### Planning the Next Sprint

During sprint planning:

* engineers select from already-prioritized work
* the team confirms scope
* the team assigns timeboxes
* engineers surface blockers and dependencies
* the team commits to the work or defers it

Each engineer commits to up to 24 hours of timeboxed work per sprint.

Timeboxes represent expected effort, not performance targets.

## Feature Demos

Completing a meaningful piece of work often includes demonstrating it.

Feature demos help to:

* share context across the team
* validate that work delivers the intended value
* surface gaps or follow-up ideas early
* support release communication and storytelling

Keep demos lightweight and timely.

Capture any questions, issues, or improvement ideas from a demo as GitHub issues, and plan them like any other work.

## Changelog & Release Communication

We communicate some completed work externally through the FlowFuse changelog and release highlights.

For detailed guidance on writing changelog posts, see [Writing Changelog Posts](/handbook/engineering/releases/writing-changelog/).

Work may be changelog-worthy when it:

* delivers visible user value
* introduces new functionality or behavior
* significantly improves an existing workflow
* fixes an impactful or user-facing bug

Who publishes changelog entries may change over time. Either way, engineering surfaces the notable work and the context behind it.

### Communicating Highlights to Product & Marketing

Engineering shares release highlights through the standing Product ↔ Marketing Sync, a fortnightly meeting held during weeks 2 and 4 of the release cycle.

The Engineering Manager represents engineering in this meeting.

Issue labels help Engineering Managers spot which completed or in-flight items are worth sharing.

## Issue Labels (How We Make Work Visible)

Issue labels are a shared contract that supports planning and execution.

From the labels alone, an engineer should be able to understand:

* what kind of work an issue represents
* where it lives in the system
* how much effort we expect it to take
* whether it is ready to work

### When We Apply Labels

* We apply labels before and during sprint planning.
* Sprint planning finalizes them.
* Every issue we commit to a sprint carries a full set of labels.

An issue missing required information is not ready to work.

### Effort & Timeboxing

Timeboxes indicate expected effort, not complexity or importance.

* Keep timeboxes small.
* Break down anything larger than a few hours.
* Mark unclear work explicitly.

## Defining Done

An issue is done once we have merged and deployed it and finished any required follow-up: documentation, validation, or release communication.

Work that has not shipped, or that nobody has validated, is not done.

## Ad Hoc Collaboration (Async-First, Flexible)

Engineering at FlowFuse is async-first by default.

We prefer written context, Slack threads, issues, and docs that preserve focus time.

At the same time, we are pragmatic and flexible.

Use a quick Slack huddle, a pairing session, or a short sync when that is the fastest way to unblock work or align.

## Worked Example

### Scenario

A recurring issue where Node-RED flows sometimes fail to deploy after an upgrade.

### Monday Engineering Meeting

* An engineer adds the topic to the agenda issues list with brief context.
* The team votes and discusses the issue.
* The group agrees it needs investigation, but scope is unclear.

Nobody commits to sprint work here. The meeting creates alignment, not assignments.

### Issue Creation

An engineer opens a GitHub issue with:

* a clear work item type
* a single work type
* relevant area labels
* time:TBD

The issue is visible but intentionally not sprint-ready.

### Sprint Planning

* Prioritization already happened outside sprint planning.
* During planning, the team agrees to break it into smaller tasks.
* The team creates an investigation task, timeboxes it, and pulls it into the sprint.

### Execution

* An engineer works the investigation task.
* Anything further it uncovers goes back through planning.

This keeps work small, explicit, and intentional.

## How the Pieces Fit Together

* The Monday engineering meeting builds alignment and shared understanding.
* Sprint planning commits to a realistic slice of already-prioritized work.
* Issue labels make that work explicit and visible.
* Async-first collaboration supports day-to-day execution.

Together, these create a system that favors clarity over urgency, small work over heroic effort, and shared understanding over silent assumptions.

## Engineering KPIs

These metrics show how well the engineering system described above works over time.

We use them to understand trends and surface constraints, not to evaluate individual performance or enforce targets.

- **UI/UX Work:** This is generally work in Figma for product, website or the components library. Define the deliverable as an MVP prototype, or at least enough for engineering to start and iterate on.
- **Engineering:** Formulate the questions that need answers up front and answer them as the deliverable: which technology to use, how to scope down the feature set, and how to deliver the results. Answer these before the design sprint starts.

##### Defining Done

Mark an item as 'Done' on the Development board only once you have:

 - merged all related code changes
 - added suitable unit and system level tests
 - updated the documentation
 - met the acceptance criteria identified in the Story
 - recorded the feature demo

##### Feature Demos

Part of finishing an item is being able to demonstrate it in action. A demo lets others see the feature working, gives us material for the release announcement, and surfaces gaps or places to improve.

The developer responsible for the feature records its demo and walks through what it does. If you spot a problem, a challenge, or an improvement while reviewing one, comment under the video in the Slack channel and open a GitHub issue so we can track and prioritize it.

Record demos early, so there is time to act on what they surface.

Demos should consist of:

 - A short (< 5 minute where possible) screen capture walk through of the feature with commentary.
 - Cover the feature from a user's perspective: what value do they get from it.
 - Upload the video to the relevant issue, or link it there.
 - A post in the [`#feature-demos`](https://flowfuse.slack.com/archives/C04GW82DJFK) Slack channel once the work is ready to deliver.
 - Share intermediate demos that refine scope or gather feedback during a sprint in the relevant `#proj-` channel instead (see [Communication](/handbook/company/communication/#project-channels)).

We no longer use Engineering Throughput as a primary metric.

Instead, we track Engineering Time to Value (median and P75) and ticket type distribution to understand delivery speed and bottlenecks.

### Engineering Time to Value (Median)

**TL;DR**  
How long a typical piece of engineering work takes to go from started to done.

### Engineering Time to Value (P75)

**TL;DR**  
How long the slowest 25% of engineering work takes to go from started to done.

### Ticket Type Distribution

**TL;DR**  
The ratio of feature work to other work (bugs, chores, maintenance).
