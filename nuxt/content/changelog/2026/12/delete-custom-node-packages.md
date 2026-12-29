---
title: Delete Custom Node packages from the Team Library
description: Team owners can now remove packages from their team's Custom Node catalog without using the npm CLI
date: 2026-12-09 12:00:00
release: "3.4"
authors: ["serban-costin"]
tags:
 - changelog
issues:
 - https://github.com/FlowFuse/flowfuse/issues/9262
 - https://github.com/FlowFuse/flowfuse/pull/9343
 - https://github.com/FlowFuse/flowfuse/pull/9355
 - https://github.com/FlowFuse/flowfuse/pull/9361
---

Until now, removing a package from your team's Custom Node catalog meant logging in to the team registry with the npm CLI and running `npm unpublish` yourself.

Team owners can now delete a package straight from the Custom Nodes tab of the Team Library: open the menu next to the package and choose "Delete package". Deleting a package removes all of its versions and can't be undone, so you'll be asked to type its full name to confirm.

If your team has the Bill of Materials feature enabled, the confirmation also lists the Hosted and Remote Instances that have the package installed, grouped by the version they run, with a link to each one. Deleting a package doesn't uninstall it from those Instances, so they will fail to start the next time they restart, because the package can no longer be installed, so remove it from them first.

![The Delete package dialog warning that the package is installed on 5 Instances, listing the Hosted and Remote Instances under each installed version](./images/delete-custom-node-package.png){data-zoomable}

The FlowFuse Expert can delete packages for you too. It follows the same rules and asks you to confirm first.

Every deletion is recorded in the team's audit log.

More details on publishing and managing your team's packages can be found in the [Custom Node documentation](/docs/user/custom-npm-packages/).
