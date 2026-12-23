import express from "express";
import {
  registerStudentHandler,
  loginHandler,
  refreshHandler,
  logoutHandler,
  meHandler,
} from "./auth.controller.js";
import { requireAuth } from "../../shared/middlewares/auth.js";

const router = express.Router();

router.post("/register/student", registerStudentHandler);
router.post("/login", loginHandler);
router.post("/refresh", refreshHandler);
router.post("/logout", logoutHandler);
router.get("/me", requireAuth, meHandler);

export default router;
