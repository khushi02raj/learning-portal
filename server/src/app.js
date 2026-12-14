const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");

const env = require("./config/env");
const authRoutes = require("./modules/auth/auth.routes");
const courseRoutes = require("./modules/courses/course.routes");
const { notFoundHandler, errorHandler } = require("./shared/middlewares/errorHandler");

const app = express();

app.use(
  cors({
    origin: env.clientOrigins,
    credentials: true,
  })
);
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());

app.get("/health", (_req, res) => {
  res.status(200).json({ success: true, message: "MMP LMS API running" });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/courses", courseRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
