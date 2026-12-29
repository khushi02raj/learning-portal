import { emitEvent } from "../../shared/events/realtime.js";
import slugify from "../../shared/utils/slugify.js";
import Course from "./course.model.js";
import { z } from "zod";
import { COURSE_STATUS } from "./course.constants.js";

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

const listCourses = async (role: string) => {
  const filter =
    role === "manager" || role === "super_admin"
      ? { status: { $ne: "archived" } }
      : { status: "published" };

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

const createCourse = async (payload: any, userId: string) => {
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
export { listCourses, createCourse };
