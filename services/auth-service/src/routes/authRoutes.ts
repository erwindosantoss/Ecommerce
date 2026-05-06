import express from "express";
import { login } from "../controllers/authController";
import { register } from "../controllers/authController";
import { updateProfile } from "../controllers/authController";

const router = express.Router();

router.post("/login", login);
router.post("/register", register);
router.put("/update-profile", updateProfile);

export default router;