import express from "express";
import cookieParser from "cookie-parser";
import path from "path";
import cors from "cors";

import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import { connectDB } from "./lib/db.js";
import { ENV } from "./lib/env.js";
import { app, server } from "./lib/socket.js";
import dotenv from "dotenv";
dotenv.config();

const __dirname = path.resolve();
const PORT = ENV.PORT || 3000;

// Middlewares
app.use(express.json({ limit: "5mb" })); 
app.use(cors({ origin: ENV.CLIENT_URL, credentials: true }));
app.use(cookieParser());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

app.get("/", (req, res) => {
  res.send(" Welcome to server!");
});


app.post("/api/auth/login", (req, res, next) => {
  console.log(" Welcome to server — user just logged in!");
  next(); 
});

// Deployment setup
if (ENV.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("*", (_, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}

// Start server
server.listen(PORT, () => {
  console.log(` Server running on port: http://localhost:${PORT}`);
 
  connectDB();
});
