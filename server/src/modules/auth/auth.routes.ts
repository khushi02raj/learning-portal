import express from "express";
import {
  registerStudentHandler,
  loginHandler,
  refreshHandler,
  logoutHandler,
} from "./auth.controller.js";

const router = express.Router();

router.post("/register/student", registerStudentHandler);
router.post("/login", loginHandler);
router.post("/refresh", refreshHandler);
router.post("/logout", logoutHandler);

export default router;
