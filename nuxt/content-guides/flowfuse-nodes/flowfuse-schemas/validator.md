---
title: Schema Validator
metaTitle: "Schema Validator"
navTitle: Schema Validator
navOrder: 50
meta:
  description: The Schema Validator node checks Node-RED messages against a published version of your team's data schemas.
---

# Schema Validator

> Available to all Edge, Hub and Fleet teams on FlowFuse Cloud or self-hosted installations from version 3.4.

Checks a message against a published version of one of your team's data schemas. A valid message is sent on unchanged. An invalid one is thrown to a Catch node.

## Configuration

- **Schema**: a schema from your team. Use the refresh button after adding one or publishing a version.
- **Version**: a published version. A published version never changes, so the flow keeps the rules it was built with. Deprecated versions still validate.
- **Property**: the `msg` property to check, `payload` by default.

Each field can also come from an environment variable, such as `SCHEMA_ID` or `data.${SECTION}`. The schema variable holds the schema ID, not its name.

A JSON string or Buffer is parsed before it is checked. The message itself is not changed.

## Errors

A Catch node receives `msg.error`, with `msg.error.code` set to:

| Code | Meaning |
| --- | --- |
| `invalid_payload` | The value does not match the schema. `msg.error.cause` lists each problem with its `path`, `keyword` and `message`, such as `/reading must be number`. |
| `invalid_property` | The property is missing or `null`. |
| `schema_unavailable` | The schema cannot be loaded. `msg.error.cause.code` says why (see below). |

For `schema_unavailable`, `msg.error.cause.code` is one of:

| Code | Meaning |
| --- | --- |
| `schemas_not_enabled` | Data schemas are not enabled for the team. |
| `schema_not_found` | No schema or version is selected, the schema does not exist, or the schema or version environment variable is not set. |
| `version_not_found` | The version does not exist or is not published. |
| `platform_unreachable` | FlowFuse cannot be reached and the version was never fetched. |
| `platform_error` | FlowFuse returned an error. |
| `invalid_schema` | The schema cannot be compiled. |
| `external_reference` | The schema has a `$ref` outside its own document. |
| `unsupported_dialect` | The schema's `$schema` is not JSON Schema 2020-12. |

The node status shows `not enabled` when data schemas are not enabled for the team.

## Offline

Fetched versions are cached in the Node-RED `storage` folder, so they keep validating when FlowFuse cannot be reached, and after the schema is deleted on FlowFuse. A version that was never fetched needs FlowFuse to be reachable.

## Example Flow

Choose a schema and version in the Schema Validator node before deploying.

::render-flow{:height="300"}
```json
[{"id":"a1f0c3d2e4b5a601","type":"inject","z":"f1e2d3c4b5a69788","name":"Valid reading","props":[{"p":"payload"}],"repeat":"","crontab":"","once":false,"onceDelay":0.1,"topic":"","payload":"{\"sensorId\":\"line-1\",\"reading\":21.5}","payloadType":"json","x":140,"y":80,"wires":[["a1f0c3d2e4b5a603"]]},{"id":"a1f0c3d2e4b5a602","type":"inject","z":"f1e2d3c4b5a69788","name":"Invalid reading","props":[{"p":"payload"}],"repeat":"","crontab":"","once":false,"onceDelay":0.1,"topic":"","payload":"{\"sensorId\":\"line-1\",\"reading\":\"high\"}","payloadType":"json","x":150,"y":140,"wires":[["a1f0c3d2e4b5a603"]]},{"id":"a1f0c3d2e4b5a603","type":"schema-validator","z":"f1e2d3c4b5a69788","name":"","schema":"","schemaType":"id","version":"","versionType":"id","title":"","property":"payload","propertyType":"msg","x":380,"y":110,"wires":[["a1f0c3d2e4b5a604"]]},{"id":"a1f0c3d2e4b5a604","type":"debug","z":"f1e2d3c4b5a69788","name":"Valid","active":true,"tosidebar":true,"console":false,"tostatus":false,"complete":"payload","targetType":"msg","statusVal":"","statusType":"auto","x":570,"y":110,"wires":[]},{"id":"a1f0c3d2e4b5a605","type":"catch","z":"f1e2d3c4b5a69788","name":"","scope":["a1f0c3d2e4b5a603"],"uncaught":false,"x":370,"y":200,"wires":[["a1f0c3d2e4b5a606"]]},{"id":"a1f0c3d2e4b5a606","type":"debug","z":"f1e2d3c4b5a69788","name":"Problems","active":true,"tosidebar":true,"console":false,"tostatus":false,"complete":"error","targetType":"msg","statusVal":"","statusType":"auto","x":580,"y":200,"wires":[]},{"id":"a1f0c3d2e4b5a607","type":"global-config","env":[],"modules":{"@flowfuse/nr-schema-nodes":"0.1.0"}}]
```
::
