import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => c.json({ ok: true }));

app.get("/test/:id", (c) => c.json({ id: c.req.param("id") }));

export default app;
