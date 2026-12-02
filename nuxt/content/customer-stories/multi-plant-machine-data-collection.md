---
metaTitle: "How Walter Tools Automated Machine Data Collection Across Five Plants"
title: How Walter Tools Connected Five Plants on One Platform and Scaled 130x With the Same IT Team
description: Walter Tools replaced five separate systems with FlowFuse for machine data collection across five plants, feeding its MES and SAP with the same IT team.
image: /images/stories/walter.png
date: 2025-12-16
usecase:
  - production-monitoring
logo:
hubspot:
    formId: 1cab86cb-5c81-40ab-be4b-a6ae94f38ac8
structuredData:
    faqTitle: "Frequently Asked Questions"
    faq:
        - question: "What does Walter Tools use FlowFuse for?"
          answer: "Walter Tools uses FlowFuse for machine data collection at five production units, routing the data to its [MES](/use-cases/mes/), SAP, [InfluxDB](/docs/node-red/database/influxdb/), [shop floor dashboards](/platform/dashboard/) and an energy management system. It also uses FlowFuse to send SAP order data and CNC programs to machines."
        - question: "How does Walter Tools connect the same machine type at different plants?"
          answer: "Walter Tools builds a standard application for each common machine type and runs it on FlowFuse at every production unit where that machine is used. A [DevOps pipeline](/docs/user/devops-pipelines/) promotes tested changes to production, and a [device group](/docs/user/device-groups/) updates every device of that machine type at once."
        - question: "Can FlowFuse connect a plant that isn't on the corporate network?"
          answer: "Yes. Walter Tools' Cleveland plant runs on a separate network. Its [edge devices](/use-cases/remote-device-management/) publish machine data to the [FlowFuse MQTT broker](/docs/user/teambroker/) in FlowFuse Cloud, and Walter Tools' MES picks it up from there, with no VPN between the networks."
        - question: "Can FlowFuse send data to machines, not just collect it?"
          answer: "Yes. At Walter Tools, FlowFuse sends [SAP order data](/use-cases/it-ot-middleware/) to measurement and packaging machines and delivers CNC programs to older machines. Those machines depend on it to run."
story:
    brand: Walter Tools
    url: https://www.walter-tools.com/
    logo: /images/stories/logos/walter-logo.png
    quote: "Without FlowFuse, I would be able to support maybe one production unit, but that's it. FlowFuse gives us the chance to deliver what the business asks us for while maintaining our small team size."
    quoteAuthor: Felix Reck
    quoteRole: IT Application Manager
    challenge: Each Walter Tools production unit connected its machines its own way, leaving five separate systems and some units with no machine data at all. Keeping those systems running and connecting the rest fell to a small central IT team that wasn't allowed to hire.
    solution: Walter Tools now builds, runs and manages machine connectivity for five production units on FlowFuse. Machines of the same type use the same application at every site, and the data feeds the MES, SAP and shop floor dashboards.
    results:
        - Grew from one deployment to more than 130 on FlowFuse, with the same IT team
        - Five separate connectivity and dashboard systems replaced with one platform
        - Production machines now run on SAP data delivered through FlowFuse
        - A measurement machine integration that needed restarting up to five times a week now runs stably
        - Updates reach every machine of a type at once, with one-step rollback
        - A plant on a separate network connected to the MES without a VPN
---

Walter Tools, the cutting tool maker within Sandvik, runs machine connectivity for five production units on FlowFuse. Its small production IT team replaced five separate systems with one platform, scaled from one deployment to more than 130 and now sends SAP data straight to the machines. It did all of it without new hires.

<!--more-->

## About Walter Tools

[Walter Tools](https://www.walter-tools.com/) has made precision cutting tools since 1919. Based in Tübingen, Germany, and part of Sandvik, it makes milling, turning, grooving, holemaking and threading tools, plus custom tools and tool management services. It employs 3,800 people, produces in the Americas, Europe and Asia, and sells in more than 80 countries.

Walter Tools' production units compete with other Sandvik plants on productivity, so every site has to report machine runtime, downtime and downtime reasons to the [MES](/use-cases/mes/) the same way. That job falls to Walter Tools' central production IT team: seven people who also run the MES, SAP production planning, tool management and CAD, and who are expected to connect more machines at more sites without growing.

## Why Five Connectivity Systems Still Left Walter Tools Without Machine Data

For years, each production unit handled machine data collection its own way. The Black Forest unit built its own system, Münsingen ran another, and across the company that added up to five separate systems for connectivity and dashboards. Some units had none, so the MES couldn't say how long their machines ran, when they stopped or why, and Walter Tools had no fair way to compare units.

In 2020, Walter Tools moved production IT into central IT, and all five systems came with it. Each needed its own interface to the MES, and maintaining them took the time the team needed to connect the units that still had nothing.

Then Münsingen's commercial data collection platform hit its limit. The plant needed machines to exchange data with each other and ERP data written back into the machine controls, and the platform couldn't do either well. Production IT built its own applications instead, in [Node-RED](/node-red/), an open-source tool for building applications visually. Other production units soon asked for the same, and the number of applications grew quickly.

Walter Tools hosted those applications itself in Docker containers, and only Felix Reck, the IT application manager leading the work, knew how to run them. As the setup grew, so did the work of keeping it running, as Reck recalls.

> My main task became deploying another Docker container, and then another. I didn't have time anymore to bring value by developing.

Networks added to the problem. Every site was set up differently, and the Cleveland, Ohio, plant wasn't on the company network at all.

## Why Walter Tools Chose FlowFuse for Machine Data Collection

Walter Tools moved to FlowFuse in 2024 and outgrew its first plan within months. Instead of running its own infrastructure and stitching tools together, it now builds, runs and manages every application on one industrial application platform, with an MQTT broker, dashboards and remote logs built in, and [integrations](/integrations/) for the machines and business systems it needed to connect. Because FlowFuse is built on Node-RED, Walter Tools' existing applications moved across unchanged. Reck described the difference at Node-RED Con 2025.

> Keeping track of the settings files, making sure everything is secured and the password is set on the editor, that was a problem. Now using FlowFuse, that's not a topic anymore. The only thing we have to do manually is installing the device agent.

Getting there meant clearing one big hurdle: approval for a cloud platform on Walter Tools' corporate network. FlowFuse's [security model](/platform/security/) made that possible. The [FlowFuse Device Agent](/platform/device-agent/) connects out from each machine over an encrypted connection, and the editor on the device can be switched off. FlowFuse Cloud also fits Walter Tools' cloud-first IT strategy.

## How Walter Tools Connects Machines on FlowFuse Today

Walter Tools runs each deployment where it makes most sense and manages all of them from FlowFuse. At the machines, Revolution Pi units run the FlowFuse Device Agent, including on older machines that use simple 24V signals or can only receive CNC programs over SMBv1. In Walter Tools' data center, deployments read newer machines over [OPC UA](/docs/flowfuse-nodes/edge/opcua/), and management dashboards run in FlowFuse Cloud.

Anything the production line depends on, such as machines exchanging data, stays on-premises, so it keeps running if the network or internet connection drops.

The [FlowFuse MQTT broker](/docs/user/teambroker/) sits at the center, passing data to the MES, SAP, a cloud [InfluxDB](/docs/node-red/database/influxdb/) for history, the dashboards and Optenda, an energy management system.

![Walter Tools' machine connectivity architecture on FlowFuse: servers and Revolution Pi units at each production unit, a local MQTT broker bridged to FlowFuse Cloud, and data flowing to InfluxDB, dashboards and the MES](./images/stories/waler-architecture.png "Walter Tools' machine connectivity architecture on FlowFuse"){data-zoomable}

### Building an Application Once and Reusing It at Every Production Unit

When Walter Tools connects a machine type for the first time, it builds one standard application for it on FlowFuse. The next time that machine turns up, in the same unit or at another plant, the team reuses the application instead of starting over. A unit with no connectivity at all gets the same setup as the most advanced one.

Keeping all those copies in step used to be the hard part. Now a change is [built and tested away from production](/docs/user/devops-pipelines/), then rolled out to every machine of that type in one go. If something goes wrong, the previous [snapshot](/docs/user/snapshots/) is back in a single step.

The data is standardized too. Every machine reports the same short list of downtime reasons, worked out by the applications from machine signals and the MES, so operators no longer enter them by hand and units can be compared fairly.

![Standard machine connectivity application built on Node-RED, running on FlowFuse](./images/stories/walter-flow.png "Standard machine connectivity application built on Node-RED, running on FlowFuse"){data-zoomable}

### Connecting a Plant Outside the Corporate Network Through FlowFuse Cloud

For Cleveland, the usual answer would have been a VPN into Walter Tools' network and the security approvals that come with it. Instead, the plant's Revolution Pi units send data out to the FlowFuse MQTT broker in FlowFuse Cloud, where the MES picks it up. Neither network opens up to the other.

### Sending SAP Data to Measurement and Packaging Machines

Walter Tools' newer projects send data to machines, not just collect it, with FlowFuse as the [integration layer](/use-cases/it-ot-middleware/) between SAP and the shop floor. When an operator scans an order at the measurement machine, a FlowFuse application sends the target values, tolerances and workpiece type from SAP to the machine, then writes the results back.

It replaced supplier-built code whose server needed restarting up to five times a week, and it has run stably since. Reck walked through the full setup in [his talk](https://www.youtube.com/watch?v=IgXeVeznsN0).

The automated packaging machines go further. Their order data comes from SAP through FlowFuse Cloud, so boxes are packed and labelled for the right order.

Walter Tools can even start before a machine arrives. For a new batch-sorting machine, Reck installed a Revolution Pi with the FlowFuse Device Agent at the machine builder's site and built the SAP integration while the machine was still being assembled.

### Dashboards Production Teams Build Themselves

Production IT builds dashboards with [FlowFuse Dashboard](/platform/dashboard/) and runs regular sessions teaching people across the business to build their own. More of them now build dashboards without waiting on IT.

One unit replaced the paper quality cards on its Gemba walk with iPads showing runtime and downtime reasons. Another gave operators a screen with just their next orders, and a third used its dashboards to spot machine scheduling problems.

<lite-youtube videoid="7nceTJrDnIo" params="rel=0" style="margin-top: 20px; margin-bottom: 20px; width: 100%; height: 480px;" title="Walter Tools Dashboard Demo"></lite-youtube>

## Connecting More Production Units Without Adding IT Staff

Standardizing machine connectivity across a global production network usually means a connectivity team at every site or a long systems integrator project. Walter Tools did it on one platform with the team it already had, and the time once spent keeping five systems alive now goes into projects like the measurement and packaging machines. Reck sums it up.

> It's not just about connecting machines. It's about creating the foundation that makes everything else possible.

FlowFuse is now part of production itself. Some of Walter Tools' machines can't run without the data it sends them.

## What's Next

Next, Walter Tools is bringing another production unit onto FlowFuse, with more than 100 machines between two and 50 years old. As more teams build their own applications, the focus is shifting to governance: standard development practices, consistent edge device setups and controlled access to business systems.

For a larger rollout, you can also build your first production application with our engineers and reuse it at your other lines and plants.