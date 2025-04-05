import express from "express";
import { checkAuth, login, logout, signup, updateProfile } from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

//user can update their profile only when if he is authenticated so we use protected route
router.put("/update-profile", protectRoute, updateProfile);

//if protectedRoute is done then next function is call to checkAuth
router.get("/check", protectRoute, checkAuth);

export default router;
