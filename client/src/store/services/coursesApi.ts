import { api } from "../baseApi";

export type Course = {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  category?: string;
  pricing: { amount: number; currency: "INR" };
  status: "draft" | "published" | "archived";
  createdBy: string;
};

export type CourseInput = {
  title: string;
  description?: string;
  category?: string;
  pricing?: { amount: number };
  status?: "draft" | "published";
};

const coursesApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getCourses: builder.query<Course[], void>({
      query: () => ({ url: "/courses", method: "GET" }),
      transformResponse: (response: { success: boolean; data: Course[] }) =>
        response.data,
      providesTags: ["Courses"],
    }),
    createCourse: builder.mutation<Course, CourseInput>({
      query: (course) => ({
        url: "/courses",
        method: "POST",
        data: course,
      }),
      transformResponse: (response: { success: boolean; data: Course }) =>
        response.data,
      invalidatesTags: ["Courses"],
    }),
  }),
});

export const { useGetCoursesQuery, useCreateCourseMutation } = coursesApi;
