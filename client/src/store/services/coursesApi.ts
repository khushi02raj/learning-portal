import { api } from "../baseApi";

export type Course = {
  _id: string;
  title: string;
  description?: string;
  price?: number;
  published?: boolean;
  category?: string;
};

const coursesApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getCourses: builder.query<Course[], void>({
      query: () => ({ url: "/courses", method: "GET" }),
      transformResponse: (response: { success: boolean; data: Course[] }) =>
        response.data,
      providesTags: ["Courses"],
    }),
  }),
});

export const { useGetCoursesQuery } = coursesApi;
