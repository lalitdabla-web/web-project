import express from "express";
import { body } from "express-validator";

import { createTask, getTasks, updateTask, deleteTask } from "../controller/taskcontroller.js";
import authMiddleware from "../middleware/authmiddleware.js";

const router = express.Router();

// Apply authMiddleware to all task routes
router.use(authMiddleware);

// Routes for tasks
router.post("/create", createTask);
router.get("/get", getTasks);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
