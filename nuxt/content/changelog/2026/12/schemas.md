---
title: "Schemas: Define, Test and Enforce the Shape of Your Data"
metaTitle: "Schemas: define, test and enforce your data"
description: Define the shape of your team's messages in FlowFuse, test sample messages against it, publish versions that never change, and check every message in Node-RED with the Schema Validator node.
date: 2026-12-17 12:00:00
release: "3.4"
authors: ["andrea-palmieri", "serban-costin", "noley-holland"]
tags:
  - changelog
issues:
  - https://github.com/FlowFuse/flowfuse/issues/9216
  - https://github.com/FlowFuse/flowfuse/issues/9217
  - https://github.com/FlowFuse/flowfuse/issues/9222
  - https://github.com/FlowFuse/flowfuse/issues/9229
  - https://github.com/FlowFuse/flowfuse/issues/9318
---

You can now define the shape of your team's data in FlowFuse, and have Node-RED check every message against it.

A reading with `"unit": "kelvin"` where your flows expect `Cel` or `degF` used to travel on to your broker, database and dashboards, and break somewhere far from where it came in. Now you can stop it at the source.

<video autoplay loop muted playsinline aria-label="A Node-RED flow passing readings through a schema validator, then the Schemas list, adding a required unit field in the builder, a sample message failing and then passing validation, publishing version 1.3.0, picking that version in the Schema Validator node, and an invalid message going to a Catch node" style="border: 2px solid #E5E7EB;" width="1920" height="1080" preload="none"><source src="/changelog/2026/12/images/schemas.webm" type="video/webm" /></video>

*Defining a schema, testing a message against it, publishing a version and checking messages in a flow.*

- **Define it.** Open **Schemas** in your team's sidebar and build a schema field by field, or write it as JSON Schema.
- **Test it.** Paste a sample message on the **Validation** tab and see every field pass or fail as you type.
- **Version it.** Publish a draft as a version you choose, such as `1.3.0`. Published versions never change, so flows on an older version keep working as before.
- **Enforce it.** Add the **Schema Validator** node to a flow and pick a schema and version. Valid messages pass through. Invalid ones stop at the node and go to a Catch node, with each failure listed in `msg.error.cause`.

This is available to FlowFuse Edge, Hub and Fleet teams on FlowFuse Cloud now and in FlowFuse v3.4 for Self Hosted.
