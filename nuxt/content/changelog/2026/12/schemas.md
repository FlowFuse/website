---
title: "Schemas: Check Your Data in the Flow That Sends It"
metaTitle: "Schemas: check data in the flow that sends it"
description: Describe each kind of message your team sends as a schema in FlowFuse, try it on real messages, publish a version, and have the Schema Validator node check every message in your flows.
date: 2026-12-17 12:00:00
release: "3.4"
authors: ["andrea-palmieri", "serban-costin", "noley-holland"]
tags:
  - changelog
issues:
  - https://github.com/FlowFuse/flowfuse/issues/9216
---

A message with the wrong shape usually fails far from where it was sent. A temperature reading with `"unit": "kelvin"`, when your flows expect `Cel` or `degF`, passes through your broker and turns up as a wrong number on a dashboard or a failed database query. By then it takes time to trace it back to the flow that sent it.

Schemas catch that message in the flow that sends it. A schema describes one kind of message: the fields it has, their types, which ones are required and the values they allow. You keep your team's schemas in FlowFuse, and the new Schema Validator node checks messages against them in Node-RED.

<video autoplay loop muted playsinline aria-label="A Node-RED flow passing readings through a schema validator, then the Schemas list, adding a required unit field in the builder, a sample message failing and then passing validation, publishing version 1.3.0, picking that version in the Schema Validator node, and an invalid message going to a Catch node" style="border: 2px solid #E5E7EB;" width="1920" height="1080" preload="none"><source src="/changelog/2026/12/images/schemas.webm" type="video/webm" /></video>

*Building a schema, trying a message against it, publishing a version and checking messages in a flow.*

To start using schemas:

1. Open **Schemas** in your team's sidebar, create a schema and add its fields in the builder, or paste in a JSON Schema.
2. On the **Validation** tab, paste a real message to see which fields pass and why the others fail.
3. Publish the schema as a version, such as `1.3.0`. Published versions never change, so your flows keep the rules they were built with.
4. In Node-RED, add the **Schema Validator** node from the palette and pick the schema and version. Messages in the right shape carry on unchanged. The rest go to a Catch node, with each problem listed in `msg.error.cause`.

There is nothing to install. The node is in the palette on hosted instances, and remote instances get it with their flows. The [Schema Validator documentation](/docs/flowfuse-nodes/flowfuse-schemas/validator/) covers the settings, error codes and offline behaviour.

This is available to FlowFuse Edge, Hub and Fleet teams on FlowFuse Cloud now and in FlowFuse v3.4 for Self Hosted.
