# CNAPP Dashboard

A dashboard that is built from a JSON file. Users can add, remove and search widgets in each category.

**Live demo:** https://cnapp-eta.vercel.app

Built with React, TypeScript, Redux Toolkit, Tailwind CSS and Vite.

![Dashboard with four categories](docs/dashboard.png)

## Run locally

You need Node.js 22.12 or later.

```bash
npm install
npm run dev
```

Open http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm test` | Runs the tests |
| `npm run lint` | Runs the linter |
| `npm run build` | Checks the types and creates a production build in `dist` |
| `npm run preview` | Serves the production build |

## Requirements

| Requirement | Where to find it |
| --- | --- |
| JSON with categories and widgets | `src/data/dashboard.json` |
| Add a widget with a name and text | **+ Add Widget** in any category. Fill in the form, then select **Confirm**. A widget can also be a donut or bar chart with its own segments |
| Edit a widget (extra) | The pencil icon on the widget |
| Remove a widget | The cross icon on the widget, or clear its checkbox in the drawer |
| Search all widgets | The search box in the header |
| Store management | Redux Toolkit, in `src/store/dashboardSlice.ts` |

![Add Widget drawer](docs/add-widget.png)

## How it works

- **Removed widgets are hidden, not deleted.** Each widget has a `visible` flag, so a removed widget stays in the drawer and can be added back. Widgets that the user created also have a delete button in the drawer.
- **The drawer edits a draft.** It uses the same reducer as the store on a local copy. **Confirm** saves the copy to the store, and **Cancel** drops it.
- **Search includes hidden widgets.** It matches the widget name, widget text, chart labels and category name. Hidden widgets can be added from the results.
- **Changes are kept after a reload.** Only the user's changes are saved to `localStorage`, and they are applied on top of the JSON. Edits to the JSON therefore show up after a reload. **Reset dashboard** in the options menu removes the changes. A widget that the user edited keeps the user's version until then. If the dashboard is open in two browser tabs, the last change wins.

To add a category or a widget, edit `src/data/dashboard.json`. A widget has the type `donut`, `bar` or `text`. A chart with no segments shows "No graph data available!".

## Differences from the reference image

- The refresh button and the "Last 2 days" filter are disabled, because the sample data is static.
- The notification bell and the user name are only part of the layout.
- The Medium, Low and Negligible values in the Registry Scan charts are sample values, because the image cuts them off.
