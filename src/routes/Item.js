import express from "express";
import {
  GetAllItems,
  GetItem,
  CreateItem,
  UpdateItem,
  DeleteItem,
} from "../controller/Item.js";
import { verifyToken, requireRole } from "../middleware/authMiddleware.js";

const routerItem = express.Router();

// Public routes - anyone can view items
routerItem.get("/", GetAllItems);
routerItem.get("/:id", GetItem);

// Protected routes - admin and coordinator only
routerItem.post(
  "/",
  verifyToken,
  requireRole("admin", "coordinator"),
  CreateItem,
);
routerItem.put(
  "/:id",
  verifyToken,
  requireRole("admin", "coordinator"),
  UpdateItem,
);
routerItem.delete(
  "/:id",
  verifyToken,
  requireRole("admin", "coordinator"),
  DeleteItem,
);

export { routerItem };
