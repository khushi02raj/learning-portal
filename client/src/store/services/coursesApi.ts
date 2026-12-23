import { api } from "../baseApi";

export type Course = {
  _id: string;
  title: string;
  description?: string;
  price?: number;
  published?: boolean;
  category?: string;
};
type WithoutId<T> = Omit<T, "_id">;

const coursesApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getCourses: builder.query<Course[], void>({
      query: () => ({ url: "/courses", method: "GET" }),
      transformResponse: (response: { success: boolean; data: Course[] }) =>
        response.data,
      providesTags: ["Courses"],
    }),
    createCourse: builder.mutation<Course, WithoutId<Course>>({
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
