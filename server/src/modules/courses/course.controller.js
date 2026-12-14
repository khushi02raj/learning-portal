const { z } = require("zod");
const Course = require("./course.model");
const { emitEvent } = require("../../shared/events/realtime");

const courseInputSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  price: z.number().nonnegative().optional(),
  published: z.boolean().optional(),
  category: z.string().optional(),
});

const listCourses = async (_req, res, next) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: courses });
  } catch (error) {
    next(error);
  }
};

const createCourse = async (req, res, next) => {
  try {
    const payload = courseInputSchema.parse(req.body);
    const course = await Course.create({ ...payload, updatedBy: req.auth.sub });

    emitEvent("course.created", { id: course._id.toString(), title: course.title });

    res.status(201).json({ success: true, data: course });
  } catch (error) {
    next(error);
  }
};

const updateCourse = async (req, res, next) => {
  try {
    const payload = courseInputSchema.partial().parse(req.body);
    const course = await Course.findByIdAndUpdate(
      req.params.courseId,
      { ...payload, updatedBy: req.auth.sub },
      { new: true }
    );

    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    emitEvent("course.updated", { id: course._id.toString(), title: course.title });

    return res.status(200).json({ success: true, data: course });
  } catch (error) {
    return next(error);
  }
};

const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.courseId);

    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    emitEvent("course.deleted", { id: course._id.toString() });

    return res.status(200).json({ success: true, message: "Course deleted" });
  } catch (error) {
    return next(error);
  }
};

module.exports = { listCourses, createCourse, updateCourse, deleteCourse };
