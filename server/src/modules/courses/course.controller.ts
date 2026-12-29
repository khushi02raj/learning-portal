import Course from "./course.model.js";
import { emitEvent } from "../../shared/events/realtime.js";
import type { RequestHandler } from "express";
import {
  listCourses,
  createCourse,
  courseInputSchema,
} from "./course.service.js";

const listCoursesHandler: RequestHandler = async (req, res, next) => {
  try {
    const role = req.auth!.role;
    const courses = await listCourses(role);
    res.status(200).json({ success: true, data: courses });
  } catch (error) {
    next(error);
  }
};

const createCourseHandler: RequestHandler = async (req, res, next) => {
  try {
    const course = await createCourse(req.body, req.auth!.sub);
    res.status(201).json({ success: true, data: course });
  } catch (error) {
    next(error);
  }
};

const updateCourseHandler: RequestHandler = async (req, res, next) => {
  try {
    const payload = courseInputSchema.partial().parse(req.body);
    const course = await Course.findByIdAndUpdate(
      req.params.courseId,
      { ...payload, updatedBy: req.auth!.sub },
      { new: true },
    );

    if (!course) {
      return res
        .status(404)
        .json({ success: false, message: "Course not found" });
    }

    emitEvent("course.updated", {
      id: course._id.toString(),
      title: course.title,
    });

    return res.status(200).json({ success: true, data: course });
  } catch (error) {
    return next(error);
  }
};

const deleteCourseHandler: RequestHandler = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.courseId);

    if (!course) {
      return res
        .status(404)
        .json({ success: false, message: "Course not found" });
    }

    emitEvent("course.deleted", { id: course._id.toString() });

    return res.status(200).json({ success: true, message: "Course deleted" });
  } catch (error) {
    return next(error);
  }
};

export {
  listCoursesHandler,
  createCourseHandler,
  updateCourseHandler,
  deleteCourseHandler,
};
