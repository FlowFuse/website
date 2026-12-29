---
title: Subprocessors
description: The third-party service providers FlowFuse uses to deliver FlowFuse Cloud and FlowFuse Self-Hosted, what each one does, and the data it processes.
---

# List of Subprocessors

We work with trusted third-party service providers (subprocessors) to deliver our services. This page lists the subprocessors that process customer personal data when we provide and support FlowFuse Cloud, FlowFuse Self-Hosted, and FlowFuse Expert. It does not cover the tools we use for our website, sales, and marketing. Our [Privacy Policy](/privacy-policy/) explains how we handle that data.

**Last updated:** December 15, 2026

## Current Subprocessors

### Amazon Web Services (AWS)

- **Scope:** FlowFuse Cloud, FlowFuse Self-Hosted
- **Location:** Ireland (EU)
- **Purpose:** Cloud hosting, data storage, backups, and email delivery for FlowFuse Cloud
- **Data types:** All platform data, including account details, flows, snapshots, credentials, environment variables, files, and logs

When FlowFuse Expert has been enabled for FlowFuse Self-Hosted, requests are sent to the FlowFuse Expert service that is hosted within AWS. This includes: Prompts, conversation history, and the flow or instance context needed to answer a request. Some of this data is relayed to another Subprocessor, [OpenAI](#openai).

### Stripe

- **Scope:** FlowFuse Cloud only
- **Location:** USA
- **Purpose:** Payment processing and subscription management
- **Data types:** Billing contact details, payment information, tax IDs, and transaction records

### HubSpot

- **Scope:** FlowFuse Cloud, FlowFuse Self-Hosted
- **Location:** Germany (EU)
- **Purpose:** Customer relationship management, support tickets, and customer communications
- **Data types:** Name, email address, company details, support requests, and communication history

### PostHog

- **Scope:** FlowFuse Cloud only
- **Location:** Germany (EU)
- **Purpose:** Product analytics and feature management
- **Data types:** Username, team name, usage events, pages visited, and device and browser information

### Sentry

- **Scope:** FlowFuse Cloud only
- **Location:** USA
- **Purpose:** Error logging and monitoring
- **Data types:** Name, username, email address, account ID, and technical details of the error

### OpenAI

- **Scope:** FlowFuse Cloud, FlowFuse Self-Hosted
- **Location:** USA
- **Purpose:** AI model provider for FlowFuse Expert.
- **Data types:** Prompts, conversation history, and the flow or instance context needed to answer a request

OpenAI does not use this data to train its models. It retains API data for up to 30 days for abuse monitoring, then deletes it.

For FlowFuse Self-Hosted installs, the FlowFuse Expert feature must be separately enabled. If not enabled, no data is passed to this processor.

## Data Protection Safeguards

FlowFuse requires its subcontractors to comply with the same security program that protects your content. Where FlowFuse processes personal data from the European Economic Area, the United Kingdom, or Switzerland, the Standard Contractual Clauses apply as set out in your Data Processing Agreement (DPA).

For more on how we handle personal data, read our [Privacy Policy](/privacy-policy/).

## Subprocessor Changes

We email existing subscribers at least 14 days before we add or replace a subprocessor. We also update this page and the date at the top.

If you have a concern about a change, [contact us](#questions-about-subprocessors). Your DPA sets out any additional rights you have.

## Questions About Subprocessors?

Email `contact@flowfuse.com` with questions about our subprocessors or how we process your data.
