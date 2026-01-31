import express from "express";
import {
  GetAllBorrowings,
  GetBorrowing,
  CreateBorrowing,
  UpdateBorrowing,
  DeleteBorrowing,
  ApproveBorrowing,
  RejectBorrowing,
  ReturnItem,
  ApproveReturn,
} from "../controller/Borrowing.js";
import { verifyToken, requireRole } from "../middleware/authMiddleware.js";

const routerBorrowing = express.Router();

// All routes require authentication
routerBorrowing.use(verifyToken);

// CRUD routes
routerBorrowing.get("/", GetAllBorrowings);
routerBorrowing.get("/:id", GetBorrowing);
routerBorrowing.post("/", CreateBorrowing);
routerBorrowing.put("/:id", UpdateBorrowing);
routerBorrowing.delete("/:id", DeleteBorrowing);

// Approval routes (Admin/Coordinator)
routerBorrowing.post(
  "/:id/approve",
  requireRole("admin", "coordinator"),
  ApproveBorrowing,
);
routerBorrowing.post(
  "/:id/reject",
  requireRole("admin", "coordinator"),
  RejectBorrowing,
);

// Return routes
routerBorrowing.post("/:id/return", ReturnItem);
routerBorrowing.post(
  "/:id/approve-return",
  requireRole("admin", "coordinator"),
  ApproveReturn,
);

export { routerBorrowing };
