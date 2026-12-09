---
title: "Rotations"
---

# Engineering Rotations

Some work never finishes. Support tickets, Dependabot PRs and community contributions keep arriving, whatever else is in the sprint. We rotate that work through the team so it always has an owner.

Each rotation gets an issue in [`FlowFuse/engineering`](https://github.com/FlowFuse/engineering/issues) every sprint. We assign an owner to each one during [sprint planning](/handbook/engineering/project-management/#sprint-planning-friday).

| Rotation | What you do |
|---|---|
| HubSpot Support Triage | Handle engineering-specific support tickets. See [Support Triage Duty](/handbook/engineering/support/triage/#support-triage-duty). |
| Dependabot - Application Dependencies | Review and merge Dependabot PRs for application dependencies. See [Dependency Updates](/handbook/engineering/dependency-updates/). |
| Dependabot - GitHub Actions Dependencies | Review and merge Dependabot PRs for our GitHub Actions workflows. |
| Community PR Review | Respond to open PRs from contributors outside FlowFuse, so nobody waits without an answer. |
| Security Rotation | Reply to security reports and triage new issues on the [Security Squirrels board](https://github.com/orgs/FlowFuse/projects/54/views/4). Bring anything worth fixing to sprint planning. See [Security Policy](/handbook/engineering/security/). |

## How the issues get created

A GitHub workflow in `FlowFuse/engineering` opens next sprint's rotation issues on sprint planning day and closes the current ones. To change a rotation's checklist, edit its template in [`.github/templates`](https://github.com/FlowFuse/engineering/tree/main/.github/templates).
