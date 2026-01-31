import "dotenv/config";
import express from "express";
import cors from "cors";

import { routerAuth } from "./src/routes/Auth.js";
import { routerUser } from "./src/routes/User.js";
import { routerItem } from "./src/routes/Item.js";
import { routerBorrowing } from "./src/routes/Borrowing.js";

// Express setup
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/auth", routerAuth);
app.use("/users", routerUser);
app.use("/items", routerItem);
app.use("/borrowings", routerBorrowing);

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Backend Ujikom API",
    endpoints: {
      auth: "/auth (login, register, profile)",
      users: "/users (CRUD - Admin only)",
      items: "/items (CRUD - GET public, others Admin/Coordinator)",
      borrowings: "/borrowings (CRUD + approval workflow)",
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint tidak ditemukan",
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
