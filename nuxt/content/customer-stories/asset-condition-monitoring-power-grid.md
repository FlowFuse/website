---
metaTitle: "Asset Condition Monitoring Across a 7,000 km Power Grid"
title: How Four Engineers Safely Run Data Pipelines for 1,000+ Sensors on Energinet's 7,000 km Grid
description: Energinet's four engineers run asset condition monitoring data from 1,000+ grid sensors on FlowFuse, testing every change before it goes live.
image: /images/stories/energinet.jpg
date: 2026-12-08
usecase:
  - production-monitoring
logo:
structuredData:
    faqTitle: "Frequently Asked Questions"
    faq:
        - question: "How does Energinet use FlowFuse for asset condition monitoring?"
          answer: "On FlowFuse, Energinet's asset data team runs the data pipelines behind its asset condition monitoring, collecting condition data from its high-voltage equipment. They take in [SCADA](/use-cases/scada/) data and readings from retrofitted sensors and write them to [InfluxDB](/docs/node-red/database/influxdb/) and [MySQL](/docs/node-red/database/mysql/), where engineers across the grid business use them."
        - question: "How does Energinet test changes without losing live sensor data?"
          answer: "Changes are built in a development environment that writes to a separate test database, then promoted to production through a [FlowFuse DevOps pipeline](/docs/user/devops-pipelines/). [Environment variables](/docs/user/envvar/) let the same application point at test or production systems without edits."
        - question: "Can FlowFuse run on our own servers?"
          answer: "Yes. Energinet runs FlowFuse [self-hosted](/docs/install/introduction/) inside its own environment, so the team keeps full control of its infrastructure. Its existing Node-RED applications moved across without being rebuilt."
        - question: "How does FlowFuse protect applications against crashes and bad changes?"
          answer: "FlowFuse takes [snapshots](/docs/user/snapshots/) of every application automatically and on demand. Any snapshot can be restored in one step, so a crash or a bad release doesn't mean rebuilding by hand."
story:
    brand: Energinet
    url: https://www.energinet.dk/
    logo: /images/home-logos/energinet-logo.png
    quote: "With decades of SCADA data and more sensor data arriving every year, we need certainty in how we handle it. FlowFuse gives us that. We test every change before it goes into production, our backups take care of themselves, and the whole setup has a structure it didn't have before. That's what lets us grow as a mature organization."
    quoteAuthor: Simon Madsen
    quoteRole: Project Manager
    challenge: Energinet's asset data team collects condition data from more than 1,000 high-voltage sensors and SCADA feeds, and runs all of it itself, outside central IT. Every change went straight to the live system, nothing was backed up automatically, and one mistake could lose sensor data for good.
    solution: Energinet now builds, runs and manages its grid data applications on self-hosted FlowFuse. Changes are tested before they reach production, every application is backed up automatically, and applications once scattered across the organization sit on one platform.
    products:
        - Node-RED
        - FlowFuse
    results:
        - Four engineers manage condition data from across Energinet's 7,000 km high-voltage grid on FlowFuse
        - Data pipelines for more than 1,000 grid sensors moved onto FlowFuse in November 2025, on the team's own deadline
        - Every change tested in a FlowFuse development environment before it reaches live sensor data
        - Every application backed up automatically by FlowFuse, with no backup system to build or maintain
        - Sensor experiments run in a separate FlowFuse playground, so unfinished work can't reach production
        - Applications from across the organization managed in one place on FlowFuse
---

Energinet, Denmark's transmission system operator, runs the data pipelines behind asset condition monitoring for more than 1,000 grid sensors on FlowFuse. Its team of four engineers moved them onto the platform in November 2025, stopped making changes on the live system and now has every application backed up automatically, all without handing control to central IT.

## About Energinet

[Energinet](https://www.energinet.dk/) has run Denmark's electricity and gas transmission systems since 2005. Based in Fredericia and owned by the Danish state through the Ministry of Climate, Energy and Utilities, it operates 7,000 km of high-voltage electricity grid and the country's gas transmission network, with connections to Norway, Sweden, Germany, the Netherlands and the UK. It employs more than 2,600 people and sits at the center of Denmark's shift to renewable power, integrating growing amounts of wind and solar and preparing the grid for projects such as the Bornholm Energy Island.

The part of Energinet that operates and maintains the high-voltage grid relies on condition data from its equipment: transformers and reactors, overhead lines and cables, oil and gas analysis from the transformers, and the SF6 insulating gas in high-voltage breakers. Some of it comes from [SCADA](/use-cases/scada/) systems that have been recording for decades. The rest comes from sensors retrofitted to the equipment, some of them designed and calibrated in Energinet's own test lab. Engineers use the data for asset condition monitoring, tracking the health of each asset and planning maintenance before equipment fails.

Collecting that data and getting it to those engineers falls to a small asset data team of six or seven people, four of them working on it day to day. The team works apart from Energinet's central IT department so it can deliver data at the pace those engineers need.

## Why Running Everything Itself Put Energinet's Live Data at Risk

For years, the team ran its data applications on infrastructure it managed alone. By 2025, its production system was taking in readings around the clock from more than 1,000 sensors, including SF6 monitoring.

Every change went straight into that live system. Development and test copies existed, but they fell out of date as soon as anyone touched production, so changes were copied across by hand. With sensors that never stop sending, one mistake in production could mean losing data for good. For a national grid operator, which expects changes to critical systems to be tested first and every system to be recoverable, that wasn't good enough.

Nothing was backed up automatically either, so when something broke, recovery was manual work. Visibility was another problem. Colleagues elsewhere in the organization started their own applications whenever they needed one, so no one had a full picture of what was running where.

All of this fell to the team. Without central IT behind it, the team operates, updates and patches everything itself, with nobody else to step in.

## Why Energinet Moved Its Grid Data Applications to FlowFuse

The team's first plan was to build its own backup system. A FlowFuse user it already worked with suggested a different route: one industrial application platform for building, running and managing every application, with backups built in. Writing that tooling in-house would have meant maintaining it too, on top of everything the team was already carrying.

Backups started the conversation, but the team wanted a safe route to production just as much: build changes in a pre-production environment, then push them to production. FlowFuse covered both.

Nothing had to be rebuilt to get there. FlowFuse is built on [Node-RED](/node-red/), the open-source tool the team had used for years to build these applications, so they moved across unchanged. And because FlowFuse runs [self-hosted](/docs/install/introduction/) inside Energinet's own environment, the team kept full control of its infrastructure.

The rollout, led by project manager Simon Madsen, was planned step by step, starting with a test setup, and the team moved production across in November 2025, on the deadline it had set itself. Madsen credits that planning and FlowFuse's support team.

## How Energinet Runs Asset Condition Monitoring on FlowFuse Today

FlowFuse now manages all of the team's production data pipelines from one place, from the moment a reading arrives to the moment it lands in [InfluxDB](/docs/node-red/database/influxdb/) or [MySQL](/docs/node-red/database/mysql/). Four practices have made those pipelines safer to update and easier to manage.

### Testing Every Change Before It Goes Live

Changes are now built in a development environment that writes to a separate test database, so a mistake costs test data instead of grid data. When a change is ready, a [FlowFuse DevOps pipeline](/docs/user/devops-pipelines/) promotes it to production, and only a small core team can do that. Settings that differ between the two, such as connection details, live in [environment variables](/docs/user/envvar/), so the same application runs in both without edits.

### Developing New Sensors in Their Own Playground

New sensors have to be calibrated, and the same sensor behaves differently on an overhead line than on a cable, so the engineer building them needs room to experiment. That work happens in a playground on FlowFuse, open to the wider team but kept outside the pipeline, so nothing half-finished reaches production.

### Restoring Any Application From One Snapshot

FlowFuse backs up every application automatically, and the team adds its own [snapshots](/docs/user/snapshots/) before larger changes. If something breaks or a change goes wrong, the last good version is restored in one step rather than rebuilt by hand.

### Bringing Scattered Applications Onto One Platform

Applications that colleagues once started wherever they needed them now live on FlowFuse, where the team can see what exists and who owns it. It's a benefit Energinet hadn't planned for, and it gives the team's work a structure it didn't have before.

## Collecting More Grid Data Without Handing Over Control

Running critical data infrastructure this safely usually takes a much larger team, or a hand-off to central IT. Energinet's asset data team does it with four engineers. It has kept its independence and its speed, and now works with the safeguards of a much larger engineering organization.

That matters more every year, as decades of SCADA history are joined by a steady stream of new sensor data. Pipelines are what let a small team keep growing without adding risk.

Today, every application the team depends on runs on FlowFuse.

## What's Next

Next, the team plans to connect more of Energinet's high-voltage assets, with the goal of collecting IoT data from all of them on FlowFuse. It is also looking at ways to change a sensor's settings without releasing a new version of the application.
