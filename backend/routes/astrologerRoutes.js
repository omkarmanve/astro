import express from "express";

import {
  updateProfile,
  getProfile,
  getAllAstrologers,
} from "../controllers/astrologerController.js";

import authMiddleware from "../middleware/authMiddleware.js";

import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get(
  "/all",
  getAllAstrologers
);

router.get(
  "/profile",
  authMiddleware,
  getProfile
);

router.put(
  "/profile",
  authMiddleware,
  upload.single("profileImage"),
  updateProfile
);

export default router;