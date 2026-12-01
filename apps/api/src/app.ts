import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { errorHandler } from "./middlewares/error.js";
import { authRouter } from "./routes/auth.routes.js";
import { healthRouter } from "./routes/health.routes.js";
import { userRouter } from "./routes/user.routes.js";
import { fail } from "./utils/api-response.js";

export const app = express();

app.use(cors({ origin: env.CORS_ORIGIN }));
app.use(express.json());

app.use("/api/v1/health", healthRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", userRouter);

app.use((_req, res) => {
  res.status(404).json(fail("NOT_FOUND", "Recurso no encontrado"));
});

app.use(errorHandler);
