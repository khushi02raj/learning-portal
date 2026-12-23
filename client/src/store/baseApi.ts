import axios, { AxiosError, type AxiosRequestConfig } from "axios";
import {
  createApi,
  type BaseQueryFn,
  type BaseQueryApi,
} from "@reduxjs/toolkit/query/react";
import type { RootState } from "./store";
import { authActions } from "./auth/slice";
import type { UserDetails } from "./auth/type";

export const axiosInstance = axios.create({
  baseURL: "/api/v1",
  withCredentials: true,
});

type AxiosArgs = {
  url: string;
  method?: AxiosRequestConfig["method"];
  data?: unknown;
  params?: AxiosRequestConfig["params"];
  headers?: AxiosRequestConfig["headers"];
};

type AxiosBaseQueryError = {
  status?: number;
  data?: unknown;
};

const axiosBaseQuery: BaseQueryFn<
  AxiosArgs,
  unknown,
  AxiosBaseQueryError,
  object,
  object
> = async (args, api) => {
  // Get the token from the Redux state
  const token = (api.getState() as RootState).auth.token;
  // If a token exists, it will be included in the headers of the request
  try {
    const response = await axiosInstance({
      url: args.url,
      method: args.method,
      data: args.data,
      params: args.params,
      headers: {
        ...args.headers,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    return { data: response.data };
  } catch (error) {
    if (error instanceof AxiosError) {
      return {
        error: {
          status: error.response?.status,
          data: error.response?.data,
        },
      };
    }

    return {
      error: {
        status: 0,
        data: "Network error",
      },
    };
  }
};

let alreadyRefreshing: Promise<void> | null = null;

const refreshAccessToken = async (api: Pick<BaseQueryApi, "dispatch">) => {
  const refreshResponse = await axiosInstance.post("/auth/refresh");
  const session = refreshResponse.data as {
    success: boolean;
    token: string;
    user: UserDetails;
  };
  api.dispatch(
    authActions.setSession({
      user: session.user,
      token: session.token,
    }),
  );
};

/**
 * URLs for which the token should not be refreshed.
 * /auth/login	Wrong email or password
 * /auth/refresh	Refresh token expired or invalid
 */
const noRefreshUrls = ["/auth/refresh", "/auth/login"];
const baseQueryWithReauth: BaseQueryFn<
  AxiosArgs,
  unknown,
  AxiosBaseQueryError,
  object,
  object
> = async (args, api, extraOptions) => {
  // Determine if the current request can have its token refreshed
  const canRefreshToken = !noRefreshUrls.includes(args.url);
  // Attempt the initial request
  let result = await axiosBaseQuery(args, api, extraOptions);
  try {
    // If the request fails with a 401 status, attempt to refresh the token
    if (result.error?.status === 401 && canRefreshToken) {
      // If there's no ongoing refresh, start one because if two reqs go parallel, we only want one refresh request to be made as the other req will get 401 and log out the user even if the first req succeeds
      if (!alreadyRefreshing) {
        // Start the token refresh process and store the promise in alreadyRefreshing
        alreadyRefreshing = refreshAccessToken(api).finally(() => {
          // Once the refresh process is complete, clear the alreadyRefreshing variable
          alreadyRefreshing = null;
        });
      }
      // Wait for the refresh process to complete before retrying the original request
      await alreadyRefreshing;
      // Retry the original request with the new access token
      return axiosBaseQuery(args, api, extraOptions);
    } else {
      return result;
    }
  } catch {
    // If refreshing the token fails, log the user out
    api.dispatch(authActions.logout());
  }

  return result;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Courses", "Auth"],
  endpoints: () => ({}),
});
