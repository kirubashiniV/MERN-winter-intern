# Taskflow — Task Management Workspace

A small React + Vite workspace with Home and Tasks pages. The Tasks page loads todos from JSONPlaceholder and shows each task's ID, title, and completion status.

## Run locally

```sh
npm install
npm run dev
```

The app is available at the local URL printed by Vite. Run `npm run build` to create a production build or `npm run lint` to check the source.

## Project structure

```text
src/
├── components/
│   └── Layout.jsx
├── pages/
│   ├── Home.jsx
│   └── Tasks.jsx
├── App.jsx
└── main.jsx
```

## How it works

- `main.jsx` mounts the React app into the `#root` element in `index.html`.
- `App.jsx` places `BrowserRouter` around the routes. The parent route renders `Layout`; its index child renders Home at `/`, and the `tasks` child renders Tasks at `/tasks`.
- `Layout.jsx` provides the shared sidebar and header. `NavLink` navigates without a full page reload and applies the active class to the current page. `Outlet` is the slot where React Router renders the matching child page.
- `Home.jsx` is the welcome dashboard. Its task links navigate to `/tasks`.
- `Tasks.jsx` uses `useEffect` to request the todos when the page loads. The async function uses `fetch()` and `await`, checks for an HTTP error, and parses the response with `response.json()`. `useState` keeps the tasks, loading state, and any error so React can update the page when they change.
- While the request is in progress, the table shows a loading message. If the request fails, it displays an error; if it succeeds, `.map()` creates a table row for each task. The `completed` boolean determines whether its status reads Completed or Pending.
