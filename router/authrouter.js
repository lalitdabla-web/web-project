import express from "express";
import { body } from "express-validator";

import { register, login, getUsers } from "../controller/authcontroller.js";
import authMiddleware from "../middleware/authmiddleware.js";
import roleMiddleware from "../middleware/rolemiddleware.js";

const router = express.Router();

router.post(
  "/register",
  [
    body("name").notEmpty(),
    body("email").isEmail(),
    body("password").isLength({ min: 6 })
  ],
  register
);

router.post("/login", login);

router.get("/users", authMiddleware, roleMiddleware(['admin']), getUsers);

export default router;
