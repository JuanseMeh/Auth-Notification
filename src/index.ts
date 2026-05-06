import { Hono } from "hono";
import { logger } from "hono/logger";
import { serveStatic } from "hono/bun";
import { notifications } from "./routes/notifications";
import { config } from "./config";

const app = new Hono();

app.use("*", logger());

// Static assets — Bun resolves from cwd (project root), so path is src/public
app.use(
  "/public/*",
  serveStatic({
    root: "./",
    rewriteRequestPath: (path) => `./src${path}`,
  })
);

app.get("/health", (c) => c.json({ status: "ok" }));

app.route("/notifications", notifications);

app.notFound((c) => c.json({ error: "Not found" }, 404));

app.onError((err, c) => {
  console.error("[app] Unhandled error:", err);
  return c.json({ error: "Internal server error" }, 500);
});

console.log(`agora-notifications running on port ${config.port}`);

export default {
  port: config.port,
  fetch: app.fetch,
};