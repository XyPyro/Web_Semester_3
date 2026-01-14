import express from "express";

/* CONTROLLERS */
import { Register, Login } from "../controllers/AuthController.js";
import { createRole, getRoles } from "../controllers/RoleController.js";
import {
    createProfile,
    getProfiles,
    getProfileById,
    updateProfile,
    deleteProfile
} from "../controllers/ProfileController.js";

import {
    verifyToken,
    isManager,
    isPowerMan
} from "../middleware/AuthMiddleware.js";

const router = express.Router();

/* TEST */
router.get("/test", (req, res) => {
    res.json({ msg: "API OK" });
});

/* AUTH */
router.post("/register", Register);
router.post("/login", Login);

/* ROLE */
router.post("/roles", createRole);
router.get("/roles", getRoles);

/* PROFILE CRUD */
router.post("/profiles", verifyToken, isManager, createProfile);
router.get("/profiles", verifyToken, isPowerMan, getProfiles);
router.get("/profiles/:id", verifyToken, getProfileById);
router.patch("/profiles/:id", verifyToken, isPowerMan, updateProfile);
router.delete("/profiles/:id", verifyToken, isManager, deleteProfile);

export default router;
