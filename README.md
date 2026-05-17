# Dev Jobs Board

A frontend job listing app built with React + React Query. Designed to demonstrate real-world patterns used in production apps.


## Features

- **Skeleton Loading** — realistic loading states instead of spinners
- **React Query** — async data fetching with caching & error handling
- **Filters** — by job type (Remote / On-site / Hybrid) and tech stack
- **Live Search** — filters jobs in real-time across title, company & stack
- **Save Jobs** — persisted in localStorage across sessions
- **Error State** — graceful UI when the API fails
- **Empty State** — context-aware messages when no results found

## ScreenShot

[!Page Project](./design/project-not-active.png)
[!Part Not Saved](./design/not-saved.png)
[!Part Saved Jobs](./design/saved-jobs.png)
[!Part Filteration in Tab (Type || Stack)](./design/filter-job.png)
[!Part Search Job](./design/search.png)


## Tech Stack

- React 18
- React Query (TanStack Query v5)
- Tailwind CSS
- Vite


## 📁 Project Structure


```
src/
├── components/
│   ├── JobCard.jsx        # Single job card UI
│   ├── SkeletonCard.jsx   # Loading placeholder
│   ├── FilterBar.jsx      # Search + filter controls
│   ├── StatsBar.jsx       # Summary numbers
│   ├── ErrorState.jsx     # API error UI
│   └── EmptyState.jsx     # No results UI
├── hooks/
│   ├── useJobs.js         # React Query fetch hook
│   ├── useSavedJobs.js    # localStorage save logic
│   └── useFilters.js      # Filter + search logic
├── data/
│   └── jobs.js            # Mock data + fetchJobs()
└── App.jsx                # Root component

```

##  Getting Started

```bash
npm install
npm run dev

```

## Developer by (Abdelrhman Saad).
