import express, { type NextFunction, type Request, type Response } from "express";
import cors from "cors";
import routes from "./routes.js";
import { ENTERTAINMENT_CATALOG } from "./catalog.js";
import { ServiceError } from "./lib/queryEngine.js";

export function createServiceApp() {
  const app = express();

  app.use(cors({ origin: "*" }));
  app.use(express.json({ limit: "1mb" }));

  app.get("/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "entertainment-service",
      domain: "Entertainment & Fun",
    });
  });

  app.get("/catalog", (_req, res) => {
    res.json(ENTERTAINMENT_CATALOG);
  });

  // Works both at root (/) and at /api/v1/entertainment
  app.use("/api/v1/entertainment", routes);
  app.use("/", routes);

  app.use((_req, res) => {
    res.status(404).json({ error: "Not Found", message: "Route not found in entertainment-service." });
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
