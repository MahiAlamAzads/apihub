import express, { type NextFunction, type Request, type Response } from "express";
import cors from "cors";
import routes from "./routes.js";
import { PRODUCTIVITY_CATALOG } from "./catalog.js";
import { ServiceError } from "./lib/queryEngine.js";

export function createServiceApp() {
  const app = express();

  app.use(cors({ origin: "*" }));
  app.use(express.json({ limit: "1mb" }));

  app.get("/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "productivity-service",
      domain: "Productivity & Events",
    });
  });

  app.get("/catalog", (_req, res) => {
    res.json(PRODUCTIVITY_CATALOG);
  });

  // Works both at root (/) and at /api/v1/productivity
  app.use("/api/v1/productivity", routes);
  app.use("/", routes);

  app.use((_req, res) => {
    res.status(404).json({ error: "Not Found", message: "Route not found in productivity-service." });
  });

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof ServiceError) {
      res.status(err.statusCode).json({ error: err.error, message: err.message });
      return;
    }
    res.status(500).json({ error: "Internal Server Error", message: "Something went wrong." });
  });

  return app;
}
