import express from "express";
import { requireAuth, requireRoles } from "../../shared/middlewares/auth.js";
import {
  listCoursesHandler,
  createCourseHandler,
  updateCourseHandler,
  archiveCourseHandler,
} from "./course.controller.js";

const router = express.Router();

router.get(
  "/",
  requireAuth,
  requireRoles("student", "manager", "super_admin"),
  listCoursesHandler,
);
router.post(
  "/",
  requireAuth,
  requireRoles("manager", "super_admin"),
  createCourseHandler,
);
router.patch(
  "/:courseId",
  requireAuth,
  requireRoles("manager", "super_admin"),
  updateCourseHandler,
);
router.delete(
  "/:courseId",
  requireAuth,
  requireRoles("super_admin"),
  archiveCourseHandler,
);

export default router;
