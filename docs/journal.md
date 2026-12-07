# OrderPilot Journal

## 2026-12-01

- Set up the backend with Express and TypeScript, running `.ts` files directly on Node 22.
- Built `GET /health` and wrote a CORS middleware that allows only the frontend origin.
- Connected a Next.js page to the API (setup, startup error handling and the page were written with Claude's help).
- Learned: TypeScript types disappear at runtime, so the backend must validate all external data.
- Debugged "Failed to fetch": the backend was not running. Next: in-memory menu CRUD.
