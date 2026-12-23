import { api } from "../baseApi";
import type { UserDetails } from "../auth/type";

export type AuthSession = {
  success: boolean;
  token: string;
  user: UserDetails;
};

export type AuthProfile = {
  success: boolean;
  user: UserDetails;
};

type LoginRequest = {
  email: string;
  password: string;
  portal: "student" | "manager" | "super_admin";
};

type RegisterStudentRequest = {
  name: string;
  email: string;
  password: string;
};

const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthSession, LoginRequest>({
      query: (payload) => ({
        url: "/auth/login",
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Auth"],
    }),
    registerStudent: builder.mutation<AuthSession, RegisterStudentRequest>({
      query: (payload) => ({
        url: "/auth/register/student",
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Auth"],
    }),
    refreshSession: builder.mutation<AuthSession, void>({
      query: () => ({
        url: "/auth/refresh",
        method: "POST",
      }),
      invalidatesTags: ["Auth"],
    }),
    getMe: builder.query<AuthProfile, void>({
      query: () => ({
        url: "/auth/me",
        method: "GET",
      }),
      providesTags: ["Auth"],
    }),
    logout: builder.mutation<{ success: boolean }, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["Auth"],
    }),
  }),
});

export const {
  useLoginMutation: useLogin,
  useRegisterStudentMutation: useRegisterStudent,
  useRefreshSessionMutation: useRefreshSession,
  useGetMeQuery: useGetMe,
  useLogoutMutation: useLogout,
} = authApi;

export { authApi };
