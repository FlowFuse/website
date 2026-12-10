---
title: Schema Validator
metaTitle: "Schema Validator"
navTitle: Schema Validator
navOrder: 50
meta:
  description: The Schema Validator node checks messages against a published version of one of your team's data schemas and throws invalid messages to a Catch node.
---

# Schema Validator

The Schema Validator node checks a message against a published version of one of your team's data schemas. A valid message is sent on unchanged. An invalid message is not sent; it is thrown as an error for a Catch node.

The node is provided by the `@flowfuse/nr-schema-nodes` package and connects to FlowFuse automatically, so there is nothing to configure beyond choosing the schema.

## Configuration

- **Schema**: one of your team's schemas, picked from the list.
- **Version**: one of the schema's published versions. The node saves the exact version, so a flow keeps checking against the version it was built with when newer versions are published.
- **Property**: the property of `msg` to check, `payload` by default. Nested paths such as `data.reading` can be used.

The title of the chosen version is shown in the dialog. When the node has no name, the title is its label.

### Refreshing the list

The list of schemas is kept for a few minutes. Use the refresh button next to the list after adding a schema or publishing a version. There is no need to restart the instance.

### Deprecated versions

When the chosen version is deprecated, the dialog says so and shows the newest published version. A deprecated version keeps checking messages in the same way.

### Using environment variables

The schema, the version and the property can each come from an environment variable instead. Choose the environment variable type next to the field, then enter either:

- a variable name, such as `SCHEMA_ID`
- a compound string, which mixes variables with text as `${VAR}`, such as `${MAJOR}.${MINOR}.0` for the version or `data.${SECTION}` for the property

The value is read when flows start, and an error is raised if a variable is not set.

The variable for the schema holds the schema ID, not its name. With a schema from an environment variable there is no list of versions to pick from, so the version is typed as text, such as `1.1.0`, or comes from an environment variable too.

## Input

The property to check can be an object or any other JSON value. A JSON string or a Buffer holding JSON is parsed before it is checked, as the MQTT In and HTTP In nodes do. The message sent on is not changed.

## Output

The message, unchanged, when the value matches the schema. Nothing is sent when it does not.

## Errors

The node never sends a message it could not check. It throws an error instead, which a Catch node receives as `msg.error`. `msg.error.code` tells the cases apart:

| `msg.error.code` | When | Details |
| --- | --- | --- |
| `invalid_payload` | The value does not match the schema | `msg.error.message` lists every problem, such as `/reading must be number`. `msg.error.cause` holds them as an array, each with a `path` to the value that failed, the `keyword` that failed, such as `required` or `type`, and a `message`. |
| `invalid_property` | There is nothing to check | The property does not exist on the message, is `null`, or could not be read from its environment variable. |
| `schema_unavailable` | The schema cannot be loaded | `msg.error.cause.code` says why, for example the version does not exist, data schemas are not enabled for the team, or FlowFuse cannot be reached and the version was never fetched. |

The node status shows `not enabled` when data schemas are not enabled for the team, and `schema unavailable` when the schema cannot be loaded for another reason.

## Caching and offline behaviour

When flows start, the node fetches every version used by the deployed nodes. A fetched version is kept in the `storage` folder of the Node-RED user directory and used from then on without contacting FlowFuse. A published version never changes, so there is nothing to update.

If FlowFuse cannot be reached, versions that were fetched before keep working. A version that was never fetched cannot be loaded until FlowFuse is reachable again.

The saved versions survive a restart only where the `storage` folder is kept. On a self-hosted Kubernetes install this needs persistent storage to be enabled; without it, the versions are fetched again after each restart, which needs FlowFuse to be reachable.

## Requirements

Data schemas must be enabled for your team. The node is available on FlowFuse hosted instances and on devices managed by FlowFuse.

## Example Flow

The flow below checks a sensor reading and sends the problems of an invalid one to a Catch node. Open the Schema Validator node and choose one of your team's schemas and versions before deploying.

::render-flow{:height="300"}
```json
[{"id":"a1f0c3d2e4b5a601","type":"inject","z":"f1e2d3c4b5a69788","name":"Valid reading","props":[{"p":"payload"}],"repeat":"","crontab":"","once":false,"onceDelay":0.1,"topic":"","payload":"{\"sensorId\":\"line-1\",\"reading\":21.5}","payloadType":"json","x":140,"y":80,"wires":[["a1f0c3d2e4b5a603"]]},{"id":"a1f0c3d2e4b5a602","type":"inject","z":"f1e2d3c4b5a69788","name":"Invalid reading","props":[{"p":"payload"}],"repeat":"","crontab":"","once":false,"onceDelay":0.1,"topic":"","payload":"{\"sensorId\":\"line-1\",\"reading\":\"high\"}","payloadType":"json","x":150,"y":140,"wires":[["a1f0c3d2e4b5a603"]]},{"id":"a1f0c3d2e4b5a603","type":"schema-validator","z":"f1e2d3c4b5a69788","name":"","schema":"","schemaType":"id","version":"","versionType":"id","title":"","property":"payload","propertyType":"msg","x":380,"y":110,"wires":[["a1f0c3d2e4b5a604"]]},{"id":"a1f0c3d2e4b5a604","type":"debug","z":"f1e2d3c4b5a69788","name":"Valid","active":true,"tosidebar":true,"console":false,"tostatus":false,"complete":"payload","targetType":"msg","statusVal":"","statusType":"auto","x":570,"y":110,"wires":[]},{"id":"a1f0c3d2e4b5a605","type":"catch","z":"f1e2d3c4b5a69788","name":"","scope":["a1f0c3d2e4b5a603"],"uncaught":false,"x":370,"y":200,"wires":[["a1f0c3d2e4b5a606"]]},{"id":"a1f0c3d2e4b5a606","type":"debug","z":"f1e2d3c4b5a69788","name":"Problems","active":true,"tosidebar":true,"console":false,"tostatus":false,"complete":"error","targetType":"msg","statusVal":"","statusType":"auto","x":580,"y":200,"wires":[]},{"id":"a1f0c3d2e4b5a607","type":"global-config","env":[],"modules":{"@flowfuse/nr-schema-nodes":"0.1.0"}}]
```
::
