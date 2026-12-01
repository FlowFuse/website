---
title: Delete Custom Node packages from the Team Library
description: Team owners can now remove packages from their team's Custom Node catalog without using the npm CLI
date: 2026-12-17 12:00:00
release: "3.4"
authors: ["serban-costin"]
tags:
 - changelog
issues:
 - https://github.com/FlowFuse/flowfuse/issues/9262
---

Until now, removing a package from your team's Custom Node catalog meant logging in to the team registry with the npm CLI and running `npm unpublish` yourself.

Team owners can now delete a package straight from Team Library, Custom Nodes. Since a deleted package can't be brought back, you'll be asked to type its full name to confirm. The confirmation also shows which Instances and Remote Instances are currently using the package, as deleting it doesn't uninstall it from them.

Deleting a package removes all of its versions. Every deletion is recorded in the team's audit log.

More details on publishing and managing your team's packages can be found in the [Custom Node documentation](/docs/user/custom-npm-packages/).
