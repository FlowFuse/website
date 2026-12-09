---
title: "Machine Data Collection: Firsthand, Not Hearsay"
metaTitle: "Machine Data Collection for Accurate Downtime and OEE"
subtitle: "What to read from each machine, the rules that turn signals into numbers, and how to prove them on one line"
description: "Machine data collection plants can trust: the signals to read, how to connect every PLC and CNC, and the rules that keep downtime and OEE accurate."
date: 2026-12-09
image: /blog/2026/12/images/machine-data-collection.png
authors: ["sumit-shinde"]
tags:
  - posts
  - flowfuse
cta:
  type: demo
  title: "Run Your Plant on Firsthand Data"
  description: "Stop making decisions on hearsay. FlowFuse engineers work with your team to solve your toughest production problem with data straight from your machines."
structuredData:
  faq:
    - question: "Does reading machine data mean changing the PLC program?"
      answer: "Usually not. FlowFuse reads existing tags over [OPC UA](/docs/flowfuse-nodes/edge/opcua/), [Siemens S7](/docs/flowfuse-nodes/edge/s7/), [EtherNet/IP](/docs/flowfuse-nodes/edge/cip-suite/) or [Modbus](/docs/flowfuse-nodes/edge/modbus/) without touching the logic. The exception is Siemens S7-1200 and 1500 data blocks, which need optimized block access turned off and PUT/GET enabled."
    - question: "What if the machine builder has locked the program?"
      answer: "Read whatever the controller already exposes, such as OPC UA nodes or Modbus registers. If it exposes nothing, add external sensors: a current sensor for running, a stack light tap for faults and a proximity sensor for parts. Neither touches the builder's code."
    - question: "What do you need on the line to collect machine data?"
      answer: "An edge device on the machine network, such as an industrial PC or gateway running Linux or Windows, with the [FlowFuse device agent](/docs/device-agent/install/overview/) installed. It reads the nearby PLCs and sends the data out, so no other system needs direct access to the machines."
    - question: "Where does the data go once it is collected?"
      answer: "Wherever it is used. FlowFuse sends the same machine data to the MES, ERP, a historian or database, and line dashboards. Walter Tools routes it to its MES, SAP, InfluxDB, shop floor dashboards and an energy management system."
    - question: "How do you scale machine data collection across plants?"
      answer: "Prove one standard on one line, then deploy that same application to every plant, changing only site settings such as IP addresses. With FlowFuse, one team tests each update once and rolls it out to every plant from one place."
tldr:
  - "Most production numbers are hearsay: log sheets and partly connected systems miss short stops, slow running and scrap."
  - "Machine data collection reads five signals: state, part count and rejects from the machine, plus the order and schedule from ERP or MES. Any machine can be connected. Locked programs and security settings are what slow projects down."
  - "Rules turn signals into numbers: count running only when parts come off, count downtime only when the line was meant to run, and ask operators why only for longer stops."
  - "Prove it on one line for two weeks, expect reported OEE to fall, then roll it out to every plant."
---

Everything you know is either firsthand or hearsay, and hearsay is rightly trusted less. Most plants know their production numbers as hearsay, from log sheets and systems that catch only part of what happened. The one witness present for every shift is the machine.

The gap can be large. One food plant reported about 1% line downtime. When consultant Jared Spencer's team [spent two days watching the lines](https://buttondown.com/jaredspencer/archive/the-number-said-one-percent-the-floor-said-sixty/), they found the trim line and sealer down 60 to 79% of the time. The report was hearsay. The two days on the floor were firsthand, but no team can watch every line on every shift. The machine can.

Machine data collection closes that gap by reading state, counts and rejects straight from the PLCs, CNCs and sensors. Connecting the machines is only half the job, though. The rules built on top matter just as much, and this article covers both.

<!--more-->

## How Production Numbers Turn Into Hearsay

Every production report comes down to three numbers: how long each machine stopped, how fast it ran and how many good parts it made. Those numbers turn into hearsay in two ways, and both usually flatter the plant.

The first is a person writing them down. Log sheets are filled in after the shift, from memory, and nobody writes up a five-minute jam.

The second is a system that reads the machine only in part, or with the wrong rules. At Volvo Construction Equipment, the operators' own rough estimate of short stops on one turning machine was about 320 hours a year, [three times the 106](https://ebooks.iospress.nl/doi/10.3233/ATDE220121) the overall equipment effectiveness (OEE) system recorded. Some systems drop short stops on purpose: one [filtered out every stop under a minute](https://publications.lib.chalmers.se/records/fulltext/253625/local_253625.pdf).

Speed and scrap are missed even more often. In [automatic OEE data from 884 machines](https://publications.lib.chalmers.se/records/fulltext/246913/local_246913.pdf), Chalmers researchers found that almost 80% of the machines showed exactly 100% performance, the system's default value. Nine in ten showed 100% quality because reject counts were not available. The researchers asked whether these plants were [measuring OEE at all, or just availability](https://publications.lib.chalmers.se/records/fulltext/246913/local_246913.pdf).

Either way, the machine saw what happened, and the report recorded less.

::cta-image{src="/blog/2026/12/images/machine-data-collection-cta-firsthand.png" alt="Hear it straight from the machine: machine data collection with FlowFuse. Connect any machine, capture every stop, count speed and scrap, and run the same logic at every plant. Book a FlowFuse demo" cta="demo"}
::

## What the Machine Can Tell You

A firsthand account starts with the right signals. Machine data collection needs five, three from the machine and two from the business systems:

| Signal | Typical source | What it gives you |
|---|---|---|
| Machine state | PLC tag, stack light output or current sensor | Run time, downtime, start and end of every stop |
| Part count | Cycle-complete signal or machine counter | Output and actual cycle time |
| Rejects | Reject counter, checkweigher or inspection station | First-pass yield |
| Current order | ERP or MES work order, or an operator scan | Which product each stop and count belongs to |
| Production schedule | ERP or MES | Planned production time, the base for availability |

Of the five, the schedule is the one most often left out. A machine knows when it is idle but not whether it was meant to run, and planned production time [is usually not known to the machine](https://reference.opcfoundation.org/specs/OPC-40001-1/annex-c). Without the schedule, every night the line sits shut down counts as downtime.

## Getting Every Machine on the Record

To hear from every machine directly, machine data collection has to work with whatever equipment the plant runs:

| Machine | How to get the signal |
|---|---|
| Modern PLC | Read existing tags over [OPC UA](/docs/flowfuse-nodes/edge/opcua/), [Siemens S7](/docs/flowfuse-nodes/edge/s7/), [EtherNet/IP](/docs/flowfuse-nodes/edge/cip-suite/) or [Modbus TCP](/docs/flowfuse-nodes/edge/modbus/) |
| [CNC machine](/blog/2026/11/cnc-machine-monitoring/) | MTConnect, OPC UA, or the control's own interface, such as FOCAS on Fanuc |
| Older controller with a serial port | Modbus RTU or the controller's own protocol over [RS-232 or RS-485](/blog/2025/07/connect-legacy-equipment-serial-flowfuse/) |
| No usable interface | A current sensor for running, a stack light tap for faults, a proximity sensor at the outfeed for parts |
| Not yet instrumented | An operator terminal to record start and stop by hand, a secondhand stopgap until a sensor replaces it |

Picking a method from this table is usually the quick part. Projects slow down over three other issues:

- **Access.** Machine builders often lock their programs, and changing their code can void the warranty. For new equipment, make a read-only tag list part of the purchase specification, with [final payment held until it is delivered](https://www.plctalk.net/forums/threads/proprietary-rights-to-controllers-programming.111920/).
- **Security.** Reading data blocks on a Siemens S7-1200 or 1500 usually means [turning off optimized block access](https://discourse.nodered.org/t/how-can-i-count-the-running-hours-of-a-machine-plc-s7/61915) and enabling PUT/GET, which [cannot be limited to reads](https://support.industry.siemens.com/forum/CN/en/post/1158149). Agree the network design with the security team before the first connection. A common pattern isolates the machine network, so only the edge device talks to the PLC and data leaves over outbound connections.
- **Standards that do not work as listed.** A machine listed as supporting a standard may not support it in practice. When NIST connected the machines at Boeing's Auburn plant, it needed [five different setups](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=920337).

The way through all three is to start small: let the problem you are solving decide which machines come first, and connect one of each type before planning the rest. That is how the [FlowFuse Foundation Partnership](/build-with-us/) works. FlowFuse engineers start from that problem, such as downtime nobody can explain, and build the solution alongside your team, with data models and deployment patterns you can reuse at every plant.

To start on your own, [install the FlowFuse device agent](/docs/device-agent/install/overview/) on an edge device next to the machines and connect them with the nodes in our [integrations catalog](/integrations/). FlowFuse is built on Node-RED, so if your team is new to it, the free [Node-RED Fundamentals course](https://node-red-academy.learnworlds.com/course/node-red-getting-started) covers the basics.

## Reading the Machine's Account Correctly

A connected machine gives you raw signals, not production numbers. Five rules turn one into the other:

- **Tie running to parts.** A turning motor does not mean the machine is producing. If no part is counted within a set time, such as twice the ideal cycle time, treat the machine as stopped. Current sensors are easily fooled here: a hydraulic press motor runs whether or not it is pressing, and a CNC spindle can keep turning while cutting air or [during a feed hold](https://www.practicalmachinist.com/forum/threads/spindle-utilization-time.363213/).
- **Count downtime only when the line is meant to run.** Take that from the production schedule, or from an auto-mode bit until the schedule is connected. Also separate failing from waiting. A filler starved of bottles has not failed, and PackML keeps the two apart with its [Held and Suspended states](https://reference.opcfoundation.org/specs/OPC-30050/full).
- **Set ideal cycle time from the machine's top speed.** Use the fastest it can run each product, usually the nameplate rate, not last quarter's average. A generous ideal hides speed loss.
- **Keep the counter in the PLC.** A counter kept in the collection software [restarts from zero](https://discourse.nodered.org/t/how-can-i-count-the-running-hours-of-a-machine-plc-s7/61915) whenever the software restarts. Add a [store-and-forward buffer](/blog/2025/11/store-and-forward-edge-data-buffering/) so readings survive a network outage.
- **Never overwrite the machine's count.** Record scrap as a separate number, so a correction never changes what the machine saw.

Put the first two rules together with the reason threshold from the next section, and every minute of machine time goes through the same four checks:

```mermaid
flowchart TD
    A{Was the line<br/>meant to run?} -->|No| N[Not counted<br/><i>no order scheduled</i>]
    A -->|Yes| B{Is it making parts?}
    B -->|Yes| R[Running]
    B -->|No| C{Waiting on<br/>another machine?}
    C -->|Yes| W[Waiting<br/><i>downtime, reason filled in automatically</i>]
    C -->|No| D{Stopped longer<br/>than 2 minutes?}
    D -->|No| S[Short stop<br/><i>downtime, no question asked</i>]
    D -->|Yes| Q[Stop<br/><i>downtime, operator asked why</i>]
    classDef decision fill:#FFFFFF,stroke:#4F46E5,stroke-width:1.5px,color:#312E81;
    classDef running fill:#ECFDF5,stroke:#10B981,stroke-width:1.5px,color:#065F46;
    classDef downtime fill:#EEF2FF,stroke:#6366F1,stroke-width:1.5px,color:#312E81;
    classDef excluded fill:#FFFFFF,stroke:#9CA3AF,stroke-width:1.5px,color:#4B5563,stroke-dasharray:4 3;
    class A,B,C,D decision;
    class R running;
    class W,S,Q downtime;
    class N excluded;
```

The rules can tell you that a machine stopped, but not always why. For most stops, only the operator saw that.

## Getting the Operator's Account of Why

That makes the operator's account the piece most plant data is missing. In the Chalmers study of [884 machines](https://publications.lib.chalmers.se/records/fulltext/246913/local_246913.pdf), more than half of the recorded losses had no usable cause, and about 90% of the rest came from operator work such as setups, measurements and adjustments. The machines recorded those stops. Usually, only the people running them could say what caused them.

Ask them at the stop, on a screen at the machine rather than a log sheet at the end of the shift, such as the one in our [downtime logger tutorial](/blog/2026/07/build-downtime-logger/) built with [FlowFuse Dashboard](/platform/dashboard/).

![Reason screen built with FlowFuse Dashboard, asking the operator to record a downtime reason and comment for a stopped palletizer](/blog/2026/07/images/ui-table-with-popup.png "A reason screen built with FlowFuse Dashboard")

The screen shapes the answer. At one stamping plant, nearly all downtime was blamed on maintenance, the first item on the list, until the list was reordered and the answers [moved to the new first item](https://www.plctalk.net/forums/threads/logging-s7-fault-messages-with-timestamps-where-does-the-downtime-reason-come-from-at-your-plant.150308/). Four rules keep the question fair:

- **Ask only when needed.** Prompt only for stops longer than a threshold, such as two minutes, and skip those the signals already explain, such as no order scheduled or a starved machine. FlowFuse customer Walter Tools fills those in from machine signals and its MES.
- **Give no reason a head start.** Leave nothing pre-selected, and group reasons by part of the machine so none sits on top just for being first. If one reason suddenly takes most of the downtime, the screen may be choosing it, not the operator.
- **Keep the list short.** About eight reasons that describe what the operator saw, with no "Other."
- **Use the same codes at every plant.** Cascades, with more than 70 mills, has made [standard coding across sites](https://automationworld.com/analytics/article/22288506/oee-as-a-tool-for-continuous-improvement) a priority so it can compare one mill with another.

Then keep the account firsthand. If a supervisor corrects an entry, keep the operator's original, because the correction is secondhand. Discuss stops by cause and line, never by operator name. At Toyota's West Virginia plants, Jeffrey Liker, author of *The Toyota Way*, found that availability data is used for improvement, [never for individual reward or punishment](https://www.industryweek.com/operations/quality/article/21963498/is-oee-a-useful-key-performance-indicator). Operators who expect blame stop giving honest reasons.

## Seeing It for Yourself on One Line

With the signals, rules and reason screen in place, prove them on one line before they reach a second. Run the log sheet alongside the machine data for two weeks and time every stop by hand for one shift, so you have a firsthand account of your own to check against. Then compare four numbers:

1. **Total downtime:** what the old reports missed.
2. **Number of stops:** fewer than the stopwatch means the logic or threshold is hiding some.
3. **Actual against ideal cycle time:** speed loss no log sheet records. Above 100%, the ideal is set wrong.
4. **Downtime with no reason:** if it is high, fix the reason screen before copying it anywhere.

Expect [reported OEE](/blog/2026/05/fixing-oee-measurement-in-manufacturing/) to fall. Christoph Roser, a professor of production management, sees plants [routinely report 80 to 95%](https://www.allaboutlean.com/fudge-oee/) while, in his experience, most Western processes really run at 40 to 60%. Warn operations before the first report goes out, so they read the drop as a change in how losses are counted rather than a fall in performance.

## Scaling Machine Data Collection to Every Plant

Once one line is proven, deploy the same rules to every plant, so each one counts from what its machines saw. With FlowFuse, every change moves through [development, test and production](/docs/user/devops-pipelines/), then reaches each [edge device](/platform/device-agent/) in a [device group](/docs/user/device-groups/) at once, with a [snapshot](/docs/user/snapshots/) to roll back to.

```mermaid
flowchart LR
    A[Proven line<br/><i>rules per machine type</i>] --> B[Snapshot]
    B --> C[Development]
    C --> D[Test]
    D --> E[Production]
    E --> G1[Plant 1<br/><i>device group</i>]
    E --> G2[Plant 2<br/><i>device group</i>]
    E --> G3[Plant N<br/><i>device group</i>]
    classDef step fill:#FFFFFF,stroke:#4F46E5,stroke-width:1.5px,color:#312E81;
    classDef plant fill:#EEF2FF,stroke:#6366F1,stroke-width:1.5px,color:#312E81;
    class A,B,C,D,E step;
    class G1,G2,G3 plant;
```

[Walter Tools](/customer-stories/multi-plant-machine-data-collection/) runs machine data collection this way across five production units with a central IT team of seven. To see how teams take one proven line to every plant, join our live webinar, [Make the Fifth Fix Faster than the First](/webinars/2027/horizontal-deployment-in-manufacturing/), on January 26, 2027.
