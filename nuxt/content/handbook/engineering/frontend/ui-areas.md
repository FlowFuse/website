---
title: "UI Areas"
---

# UI Areas

When we talk about the FlowFuse UI we keep pointing at the same few places: "the page", "that panel", "the drawer". This page gives those places one name each, so an issue, a design or a review means the same thing to everyone.

There are five areas. They nest inside each other, and every screen in the app can be described with them.

| Area | What it is |
| --- | --- |
| **App** | The whole browser window, as set up by the [layout](./layouts.md). It owns what stays in place while you move around: the top bar and the left drawer. |
| **Page** | Everything the current route owns: the page header with its title, tabs and actions, and the main area under it. |
| **Section** | A self-contained part of a page with its own data: a table, a card, a panel, the content under a tab. The right drawer is one section, whatever it holds. |
| **Dialog** | The body of a modal that sits on top of the app. |
| **Inline** | A single element inside any other area: a button, a table row, a status pill, a counter. Toasts count as inline too. |

## See them in the app

Pick a layout and an area to see where it sits. The Platform layout also lets you pick a page pattern.

::ui-areas
::

## Page patterns

Almost every page in the Platform layout follows one of five patterns. Naming the pattern is usually the fastest way to describe a page.

| Pattern | Shape | Where you see it |
| --- | --- | --- |
| **List** | A search row and one table. | Hosted Instances, Remote Instances, Dashboards, Groups, Performance, Schemas |
| **Cards** | A search row and a stack of cards. | Applications, Pipelines, team Home |
| **Tabbed** | Tabs in the page header, and the content of the active tab. | Tables, Brokers, Library, Members, Team Settings |
| **Detail** | One record: its name and status in the page header, then independent panels. | Instance, remote instance and application pages |
| **Settings** | A detail page whose tab holds a second menu and a form pane. | Instance, application and team settings |

## Using the names

- Name the smallest area that covers what you mean. "The instances table" is a section, "the Open Editor button in a row" is inline.
- The top bar and the left drawer belong to the app. The page header, with the title and its buttons, belongs to the page. On a detail page the record's title and status are inline elements inside it.
- "Layout" always means one of the [code layouts](./layouts.md). The shape of a page inside the Platform layout is a page pattern.
