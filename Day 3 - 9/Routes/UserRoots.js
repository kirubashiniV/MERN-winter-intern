import express from "express";
import { login, logout, register } from "../controller/authController.js";
import authenticateUser from "../middleware/authMiddleware.js";
import requireRole from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

router.get("/me", authenticateUser, (req, res) => {
    res.status(200).json({ user: req.user });
});

router.get("/admin", authenticateUser, requireRole("admin"), (req, res) => {
    res.status(200).json({ message: "Welcome, admin.", user: req.user });
});

export default router;
