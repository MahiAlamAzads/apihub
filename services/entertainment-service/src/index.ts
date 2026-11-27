import "dotenv/config";
import { createServiceApp } from "./app.js";

const PORT = Number(process.env.PORT) || 4005;
const app = createServiceApp();

const server = app.listen(PORT, () => {
  console.log("entertainment-service running on http://localhost:" + PORT);
});

const shutdown = () => {
  server.close(() => process.exit(0));
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
