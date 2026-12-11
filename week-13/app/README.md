# Smart Campus availability checker — Week 13

Uses fictional Room A-101, B1 10:00–11:00 and B2 14:00–15:00. No reservations are saved. Current time is an explicit input; use09:00 for C1–C7. Only duration feedback is changed in the feature branch.

From week-13/app/, with Node22 or24 and npm:

```sh
npm ci --ignore-scripts
npm test
npm run typecheck
npm run lint
npm run build
npm run dev -- --host 127.0.0.1
```

Open the localhost URL printed by Vite. Do not expose the development server publicly. Existing dependencies are inherited unchanged from Week12; known development dependency advisories have not been resolved by this message-only task. Never deploy this prototype or add secrets. Generated dependencies, dist and .env are ignored.
