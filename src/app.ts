import { records } from "./modules/records.js";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { createRequire } from "node:module";
import { ZodError } from "zod";
import { env } from "./config/env.js";
import { auth } from "./modules/auth/routes.js";
import { dashboard } from "./modules/dashboard/routes.js";

const require = createRequire(import.meta.url);
const helmet = require("helmet");

export const app = express();

app.disable("x-powered-by");

app.use(
  helmet(),
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
  }),
  express.json({ limit: "100kb" }),
  cookieParser(),
);

app.get("/api/v1/health", (_req, res) => res.json({ status: "ok" }));

app.use("/api/v1/auth", auth);
app.use("/api/v1/dashboard", dashboard);
app.use("/api/v1/records", records);

app.use((_req, res) => res.status(404).json({ message: "Not found" }));

app.use(
  (
    err: unknown,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction,
  ) => {
    if (err instanceof ZodError) {
      res.status(400).json({
        message: "Invalid input",
        issues: err.issues,
      });
      return;
    }

    console.error(err);

    res.status(500).json({
      message: "Server error",
    });
  },
);

export default app;
