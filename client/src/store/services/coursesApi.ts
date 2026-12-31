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
  pricing?: { amount: number; currency: "INR" };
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
    updateCourse: builder.mutation<
      Course,
      { id: string; data: Partial<CourseInput> }
    >({
      query: ({ id, data }) => ({
        url: `/courses/${id}`,
        method: "PATCH",
        data,
      }),
      transformResponse: (response: { success: boolean; data: Course }) =>
        response.data,
      invalidatesTags: ["Courses"],
    }),
    archiveCourse: builder.mutation<
      { success: boolean; message: string },
      string
    >({
      query: (id) => ({
        url: `/courses/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Courses"],
    }),
  }),
});

export const {
  useGetCoursesQuery,
  useCreateCourseMutation,
  useUpdateCourseMutation,
  useArchiveCourseMutation,
} = coursesApi;
