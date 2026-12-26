import express from "express";

const app = express();
app.disable("x-powered-by");
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.get("/", (_req, res) => res.json({ message: "Hello from Weblines", framework: "express" }));

app.get("/api/greeting", (req, res) => {
  const greeting = process.env.GREETING || "Hello";
  const name = String(req.query.name || "world").slice(0, 50);
  res.json({ greeting: `${greeting}, ${name}!` });
});

const port = Number(process.env.PORT) || 3000;
const server = app.listen(port, "0.0.0.0", () => console.log(`listening on 0.0.0.0:${port}`));

// Weblines stops the old container with SIGTERM on every deploy: finish open requests first.
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
