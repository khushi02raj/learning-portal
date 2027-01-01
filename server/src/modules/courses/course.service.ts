import { emitEvent } from "../../shared/events/realtime.js";
import slugify from "../../shared/utils/slugify.js";
import Course from "./course.model.js";
import { z } from "zod";
import { COURSE_STATUS } from "./course.constants.js";
import ApiError from "../../shared/utils/ApiError.js";

export const courseInputSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  description: z.string().optional(),
  pricing: z
    .object({
      amount: z
        .number()
        .int()
        .nonnegative("Price must be a non-negative integer")
        .optional(),
      currency: z.enum(["INR"]).optional(),
    })
    .optional(),
  status: z.enum([COURSE_STATUS.DRAFT, COURSE_STATUS.PUBLISHED]).optional(),
  category: z.string().optional(),
});

const getEditableCourse = async (
  courseId: string,
  user: { id: string; role: string },
) => {
  const course = await Course.findById(courseId);
  if (!course || course.status === COURSE_STATUS.ARCHIVED)
    throw new ApiError(404, "Course not found");
  const isOwner = course.createdBy.toString() === user.id;
  if (!isOwner && user.role !== "super_admin")
    throw new ApiError(403, "Forbidden");
  return course;
};

const listCourses = async (role: string) => {
  const filter =
    role === "manager" || role === "super_admin"
      ? { status: { $ne: COURSE_STATUS.ARCHIVED } }
      : { status: COURSE_STATUS.PUBLISHED };

  const courses = await Course.find(filter).sort({
    createdAt: -1,
  });
  return courses;
};

const createUniqueSlug = async (title: string) => {
  // Titles without Latin letters or digits produce an empty slug.
  const base = slugify(title) || "course";
  let slug = base;
  let number = 2;

  while (await Course.exists({ slug })) {
    slug = `${base}-${number}`;
    number += 1;
  }

  return slug;
};

const createCourse = async (payload: unknown, userId: string) => {
  const parsedPayload = courseInputSchema.parse(payload);
  const course = await Course.create({
    ...parsedPayload,
    slug: await createUniqueSlug(parsedPayload.title),
    createdBy: userId,
    updatedBy: userId,
  });

  emitEvent("course.created", {
    id: course._id.toString(),
    title: course.title,
  });
  return course;
};

const updateCourse = async (
  courseId: string,
  payload: unknown,
  user: { id: string; role: string },
) => {
  const data = courseInputSchema.partial().parse(payload); // check the payload; all fields are optional
  const course = await getEditableCourse(courseId, user); // find it by id and check permissions

  course.set({ ...data, updatedBy: user.id });
  await course.save();
  // announce it with emitEvent, then return the course
  emitEvent("course.updated", {
    id: course._id.toString(),
    title: course.title,
  });
  return course;
};

const archiveCourse = async (courseId: string, user: { id: string }) => {
  const course = await Course.findById(courseId);
  if (!course) throw new ApiError(404, "Course not found");
  course.set({ status: COURSE_STATUS.ARCHIVED, updatedBy: user.id });
  await course.save();
  emitEvent("course.archived", {
    id: course._id.toString(),
  });
  return course;
};
export {
  listCourses,
  createCourse,
  updateCourse,
  archiveCourse,
  getEditableCourse,
};
