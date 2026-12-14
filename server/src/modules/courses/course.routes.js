const express = require("express");
const { requireAuth, requireRoles } = require("../../shared/middlewares/auth");
const { listCourses, createCourse, updateCourse, deleteCourse } = require("./course.controller");

const router = express.Router();

router.get("/", requireAuth, requireRoles("student", "manager", "super_admin"), listCourses);
router.post("/", requireAuth, requireRoles("manager", "super_admin"), createCourse);
router.patch("/:courseId", requireAuth, requireRoles("manager", "super_admin"), updateCourse);
router.delete("/:courseId", requireAuth, requireRoles("super_admin"), deleteCourse);

module.exports = router;
