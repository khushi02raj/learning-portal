import { z } from "zod";
import Course from "./course.model.js";
import { emitEvent } from "../../shared/events/realtime.js";
import type { RequestHandler } from "express";

const courseInputSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  description: z.string().optional(),
  price: z.number().nonnegative("Price cannot be negative").optional(),
  published: z.boolean().optional(),
  category: z.string().optional(),
});

const listCourses: RequestHandler = async (req, res, next) => {
  try {
    const role = req.auth!.role;
    const filter =
      role === "manager" || role === "super_admin" ? {} : { published: true };
    const courses = await Course.find(filter).sort({
      createdAt: -1,
    });
    res.status(200).json({ success: true, data: courses });
  } catch (error) {
    next(error);
  }
};

const createCourse: RequestHandler = async (req, res, next) => {
  try {
    const payload = courseInputSchema.parse(req.body);
    const course = await Course.create({
      ...payload,
      updatedBy: req.auth!.sub,
    });

    emitEvent("course.created", {
      id: course._id.toString(),
      title: course.title,
    });

    res.status(201).json({ success: true, data: course });
  } catch (error) {
    next(error);
  }
};

const updateCourse: RequestHandler = async (req, res, next) => {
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

const deleteCourse: RequestHandler = async (req, res, next) => {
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

export { listCourses, createCourse, updateCourse, deleteCourse };
