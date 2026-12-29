---
title: FlowFuse Schemas
metaTitle: "FlowFuse Schemas Nodes"
navTitle: FlowFuse Schemas
navOrder: 3
meta:
  description: Nodes that check Node-RED messages against your team's data schemas on FlowFuse.
---

# FlowFuse Schemas

> Available to all Edge, Hub and Fleet teams on FlowFuse Cloud or self-hosted installations from version 3.4.

A message with the wrong shape usually fails far from where it was sent, in a dashboard, a query or another system. FlowFuse Schemas nodes check messages against your team's data schemas in the flow that sends them.

## Nodes

- [Schema Validator](/docs/flowfuse-nodes/flowfuse-schemas/validator/): checks a message against a published schema version.

## Requirements

- FlowFuse 3.4 or later, with data schemas enabled for the team.
- Node-RED 4.x on Node.js 20 or later, or Node-RED 5.x on Node.js 22.9 or later.
- Hosted instances: a stack with nr-launcher v3.4.0 or later. The Schema Validator node is included in the stack.
- Remote instances: device agent v4.4.0 or later. FlowFuse adds the Schema Validator node to the palette.

## Existing hosted instances

An instance created before 3.4 runs on a stack without the Schema Validator node. It gets the node once it moves to the new stack:

- **Scheduled maintenance on:** the instance moves to the new stack during its next maintenance window.
- **Scheduled maintenance off:** an **Update** button shows next to the stack on the instance's Overview. Select it, or use **Settings > General > Update Stack**, to move the instance now.

Moving to a new stack restarts the instance. A restart on its own isn't enough. Scheduled maintenance is set in the instance's **Settings > Maintenance**.
