import express from "express";
import { requireAuth, requireRoles } from "../../shared/middlewares/auth.js";
import { listCourses, createCourse, updateCourse, deleteCourse } from "./course.controller.js";

const router = express.Router();

router.get("/", requireAuth, requireRoles("student", "manager", "super_admin"), listCourses);
router.post("/", requireAuth, requireRoles("manager", "super_admin"), createCourse);
router.patch("/:courseId", requireAuth, requireRoles("manager", "super_admin"), updateCourse);
router.delete("/:courseId", requireAuth, requireRoles("super_admin"), deleteCourse);

export default router;
