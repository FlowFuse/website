---
metaTitle: "How One Engineer Runs Shop Floor Automation at Two Plants"
title: How Abrasive Technology Migrated Its ERP Across Two Plants and Avoided $240K a Year in Hires
description: Abrasive Technology runs shop floor automation at two plants on FlowFuse, from machine HMIs to its ERP link, with one engineer and no new hires.
image: /images/stories/abrasive_tech.jpg
date: 2026-11-25
usecase:
  - production-monitoring
logo:
structuredData:
    faqTitle: "Frequently Asked Questions"
    faq:
        - question: "How does Abrasive Technology use FlowFuse for shop floor automation?"
          answer: "Abrasive Technology builds and runs its shop floor automation across its Ohio and UK plants on FlowFuse, including machine control screens built with [FlowFuse Dashboard](/platform/dashboard/), electroplating timers and its [integration with Business Central](/use-cases/it-ot-middleware/)."
        - question: "How does FlowFuse update identical machines at once?"
          answer: "A change is finished on one device, saved as a [snapshot](/docs/user/snapshots/) and deployed to every device of that type through the [FlowFuse Device Agent](/platform/device-agent/). If something goes wrong, the previous snapshot is restored in one step."
        - question: "Can FlowFuse connect Node-RED applications to an ERP such as Business Central?"
          answer: "Yes. Abrasive built an [integration layer](/use-cases/it-ot-middleware/) on FlowFuse that links Business Central to its production applications, so stations such as laser marking pull work order details directly from the ERP."
        - question: "Can FlowFuse support remote plants under CMMC requirements?"
          answer: "Abrasive supports its UK plant from Ohio every day while keeping to the CMMC requirements of its aerospace work, without relying on VPN access to plant equipment. See how FlowFuse approaches [security](/platform/security/)."
story:
    brand: Abrasive Technology
    url: https://www.abrasive-tech.com/
    logo: /images/stories/logos/abrasive-tech-logo-4.png
    quote: "If FlowFuse hadn't come along when it did, I honestly don't know what I would have done. Keeping all the devices in sync and all the code in sync, without a platform that pulls it all together, would have been nearly impossible."
    quoteAuthor: Josh Dudley
    quoteRole: Manufacturing and Automation Engineer
    challenge: Every custom-built line across Abrasive's two plants ran on in-house applications, updated one machine at a time and maintained by a single engineer. Then a new ERP meant reworking all of them, with no time to hire.
    solution: Abrasive now builds and runs every production application on FlowFuse. One change reaches every matching machine, one layer links the ERP to the floor, and both plants are supported remotely without a VPN.
    products:
        - FlowFuse
        - FlowFuse Device Agent
        - FlowFuse Dashboard
        - FlowFuse Project Nodes
        - Node-RED
    results:
        - About $240K a year in hiring costs avoided, with one engineer covering the work of about three developers
        - ERP migration delivered with the existing team, across every shop floor application at both plants
        - No lost output from software changes, with bugs fixed mid-shift while the line keeps running
        - UK plant supported from Ohio every day, within CMMC rules and without a VPN
        - More time for new capabilities, like a self-programming masking machine
---

Abrasive Technology runs the shop floor automation for its Ohio and UK plants on FlowFuse. One engineer now updates every machine of a type in one step, fixes issues without stopping the line and supports the UK plant from Ohio, covering work that once took about three developers.

<!--more-->

<lite-youtube videoid="7ex7TSimb58" params="rel=0" style="display: block; margin: 20px auto; width: 100%; max-width: 360px; aspect-ratio: 9 / 16; background-image: url('/images/stories/abrasive-tech-short-poster.jpg');" title="Josh Dudley, Abrasive Technology: building machine control and HMIs without a team of developers"></lite-youtube>

## About Abrasive Technology

[Abrasive Technology](https://www.abrasive-tech.com/) has made superabrasive tools and coatings for more than five decades. Brazed dental tools are its highest-volume product, and its precision grinding and coating work goes into aerospace engine programs at companies such as Rolls-Royce, Pratt & Whitney and GE. It has about $100 million in annual revenue and 400 employees, across its headquarters in Lewis Center, Ohio, and its plant in the UK.

As a high-mix, low-volume manufacturer, Abrasive finds that off-the-shelf equipment rarely fits its processes, so it designs and builds its own plating, brazing and masking lines, alongside a machine shop of around 50 CNCs. Each line runs on applications that control the equipment, drive the operator screens and exchange data with the ERP. Josh Dudley, who has automated Abrasive's processes for about 20 years, is responsible for all of them. Like many [automation and controls engineers](/teams/automation-controls/), he's expected to keep adding automation across more sites without adding people.

## Keeping Every Application in Sync Ahead of an ERP Migration

Abrasive has built the applications for its lines in-house since 2012. The first ones were Node.js programs running on Raspberry Pis. In 2019 Dudley started using [Node-RED](/node-red/), an open-source tool for building applications visually, beginning with control screens for robotic equipment. It was faster to build with and flexible enough for any machine. By 2023, Abrasive ran a mix of both, with the Node-RED projects kept in sync through GitHub. Each application worked on its own. Keeping all of them up to date across two plants was the problem.

Updates had to be made one machine at a time. When Dudley put seven identical dental tool masking machines into production, every change had to be repeated on each of the seven. Missing a small detail on one machine left them running different versions, and a bad update to a production machine can cost hours of output.

Remote access was another problem. Abrasive's aerospace work requires a CMMC-compliant network, which makes VPN access to plant equipment hard to run, yet the UK plant needed regular support from Ohio.

Then came the ERP project. Abrasive was preparing to replace its ERP with Microsoft Dynamics 365 Business Central, and because the floor applications exchange data with the ERP every day, every one of them would have to be reworked and redeployed before the switch, across both plants.

All of this fell to one engineer, and as Dudley explains, hiring more was not a quick fix.

> It's one thing to be able to hire a body. It's another thing to hire someone you can drop in. We do a lot of custom, niche work, and you don't just find somebody for that. I wouldn't have been able to get anyone up to speed in time.

## Why Abrasive Moved Its Node-RED Applications to FlowFuse

Abrasive adopted FlowFuse in 2023, as the ERP work was getting underway. The alternative was to keep piecing together separate tools for development, deployment, remote access and integration. FlowFuse brought all of it into one platform with [central management of every device](/use-cases/remote-device-management/), snapshots that deploy to a group of identical machines and roll back when needed, secure remote access without a VPN, and built-in connections between applications.

Because FlowFuse is built on Node-RED, Abrasive moved its existing applications over instead of starting again, and anyone with some coding background can pick it up quickly.

## How Abrasive Runs Production on FlowFuse Today

Today Abrasive's shop floor automation runs on 27 devices across both plants, connected to PLCs, robots and machine controls over Modbus, TCP and serial, all managed through the [FlowFuse Device Agent](/platform/device-agent/) from one place. Many sit in sealed enclosures in the plating labs, where humidity and corrosion are constant, and updates reach them without anyone opening a box. Newer operator screens are built with [FlowFuse Dashboard](/platform/dashboard/), and some dashboards also run on hosted instances in FlowFuse Cloud, managed in the same place.

Each device runs the application for its machine and talks to the equipment directly, often to controls that are decades old. The Y-Press, a custom machine behind a patented process for making large superabrasive grinding wheels, is one example. Its application reads the machine's PLC over Modbus, so the operator works from the current work order and sees live vacuum, temperature and pressure readings, with every run logged. Dudley walked through several of Abrasive's HMIs, including Modbus PLC screens like this one, laser marking and electroplating line controls, in his [Node-RED Con 2026 talk](https://www.youtube.com/watch?v=Y6LQe-7h5Kw).

![Press operator screen built in Node-RED and running on FlowFuse, showing the production order, live vacuum, temperature and pressure readings from the PLC, and process charts](./images/stories/abrasive-tech-press-hmi.png "Press operator screen built in Node-RED and running on FlowFuse, showing the production order, live vacuum, temperature and pressure readings from the PLC, and process charts"){data-zoomable}

### Updating Identical Machines With One Snapshot

Each change is now made once. It's finished on one machine, saved as a [snapshot](/docs/user/snapshots/) and deployed to every machine of that type, so all seven masking machines get the same update without anyone logging into each one.

![Operator screen on one of Abrasive's masking machines, built in Node-RED and running on FlowFuse. The machine uses a live camera view of each tool to set its own program](./images/stories/abrasive-tech-masking-machine-hmi.png "Operator screen on one of Abrasive's masking machines, built in Node-RED and running on FlowFuse. The machine uses a live camera view of each tool to set its own program"){data-zoomable}

Every snapshot is also a way back. If a change goes wrong, the previous version is restored in one step, as Dudley describes.

> You push the wrong thing, you wipe something out, and you freak out for a second. Then you realize it's no big deal. Boom, I'm right back to where I was.

### Connecting Business Central to the Shop Floor

Abrasive built an [integration layer](/use-cases/it-ot-middleware/) on FlowFuse between its ERP and the production applications. It holds the plating recipes and the calculations behind them, such as nickel deposition rates and how long each part stays in a tank. Every application works from the same values, and the plating applications use them to drive the equipment supplying current to each tank. Changes to this layer are made remotely in a weekend slot, when the lines are down.

Other stations draw on the same link. At laser marking, scanning a work order pulls the customer information and marking details straight from Business Central.

![Laser marking screen built with FlowFuse Dashboard. Scanning a work order pulls the customer information and marking details from Business Central](./images/stories/abrasive-tech-laser-marking.png "Laser marking screen built with FlowFuse Dashboard. Scanning a work order pulls the customer information and marking details from Business Central"){data-zoomable}

### Monitoring and Supporting Both Plants From One Place

The timer applications that run Abrasive's electroplating processes publish their status through [Project Nodes](/docs/user/projectnodes/) and MQTT, so machine status and the current step of every running process, at either site, show up in [one live view](/use-cases/production-line-monitoring/). Because all of Abrasive's applications run on the same FlowFuse platform, they connect to each other without stored credentials, so nobody has to chase passwords when something changes. The UK plant is supported day to day from Ohio, without travel.

## Scaling Automation Without Adding Headcount or Risk

Moving to Business Central meant reworking every application on the shop floor at both plants. Projects like that usually require extensive resources, either by hiring a systems integrator or staffing up internally. Both options require ramp-up time, and Abrasive didn't have that allowance. With FlowFuse, Dudley was able to do the work himself. He also spends less time on maintenance and upkeep, so he's building things Abrasive wouldn't have tried before, like a self-programming masking machine that uses a camera to set its own program. Dudley estimates he now covers work that once took about three developers. That's about $240,000 a year in hiring Abrasive has avoided.

Software changes have stopped putting output at risk, too. Recently, Dudley found a bug in a plating timer application and fixed it mid-shift while the line kept running. And Abrasive still meets the [CMMC requirements of its aerospace work](/platform/security/) while supporting its UK plant from Ohio every day.

## What's Next

Next, Abrasive is turning to the data its plants already produce. It plans to bring process data now held in CSV files and Power BI reports onto the same platform, then build a production quality module and start applying AI to the data its applications collect.

For a larger rollout, you can also [build your first production application with our engineers](/build-with-us/) and reuse it at your other lines and plants.
