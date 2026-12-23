# Learning Management System Architecture

## 1. Project Overview

The project is a MERN-style learning management portal with:

- A React and Vite client.
- A Node.js and Express server.
- MongoDB through Mongoose.
- Redux Toolkit for client authentication state.
- RTK Query with Axios for API calls.
- JWT access tokens and database-backed refresh tokens.

The browser stores the access token in Redux and the refresh token in an HttpOnly cookie.

## 2. Client Structure

### App Entry

`client/src/main.jsx` restores the session before React renders the routes.

Startup flow:

1. Render a loading session message.
2. POST to `/api/v1/auth/refresh`.
3. If refresh succeeds, dispatch `authActions.setSession()`.
4. If refresh fails with `401`, remain logged out.
5. Render the application.

The refresh request uses browser cookies.

### Redux Store

`client/src/store/store.tsx` configures the Redux store:

```tsx
configureStore({
  reducer: {
    auth: authReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});
```

- The `auth` slice holds the session.
- The `api` reducer and middleware belong to RTK Query. They handle caching, loading states, and refetching.

The Redux provider is registered in `client/src/App.jsx`, making the store available throughout the component tree.

### Auth State

`client/src/store/auth/slice.tsx` stores:

- `userDetails`: the authenticated user or `null`.
- `token`: the short-lived JWT access token or `null`.
- `isLoggedIn`: whether a session is active.

Important Redux actions:

- `setSession`: stores the user and access token.
- `logout`: resets the auth state.

Redux state is held in memory. It is lost on page reload, which is why startup calls the refresh endpoint.

### Protected Routes

`ProtectedRoute.jsx` uses `getIsLoggedIn` from Redux.

- Logged out: redirect to `/login`.
- Logged in: render the protected portal layout.

`PublicOnlyRoute` prevents an authenticated user from remaining on `/login`.

### API Layer

```text
Components, main.jsx
        ↓ use
services/authApi.ts, services/coursesApi.ts
        ↓ built on
baseApi.ts
        ↓ uses
axiosInstance
```

Components never call Axios directly. Each feature has its own file in `client/src/store/services`, which adds endpoints with `api.injectEndpoints()`.

`client/src/store/baseApi.ts` contains:

| Piece                 | Job                                                |
| --------------------- | -------------------------------------------------- |
| `axiosInstance`       | Sets the base URL and includes cookies             |
| `axiosBaseQuery`      | Sends one request with the access token from Redux |
| `refreshAccessToken`  | Gets a new access token and saves it in Redux      |
| `baseQueryWithReauth` | Decides when to refresh, retry, or log out         |
| `createApi`           | Creates the RTK Query API                          |

Every RTK Query request goes through `baseQueryWithReauth`:

1. Send the request.
2. If the response is not a `401`, return it.
3. If the URL is in `noRefreshUrls`, return the error.
4. Otherwise, refresh the access token.
5. If the refresh succeeds, retry the original request once and return that answer.
6. If the refresh fails, dispatch `authActions.logout()`.

`baseApi.ts` refreshes with plain Axios instead of the `refreshSession` endpoint. Importing `authApi.ts` there would create a circular import.

## 3. Server Structure

The backend uses ES modules and TypeScript application modules. It runs as an Express server and connects to MongoDB before listening.

TypeScript commands:

```bash
npm --prefix server run typecheck
npm --prefix server run build
npm --prefix server run dev
npm --prefix server start
```

`tsx` runs TypeScript during development. `tsc` type-checks and compiles it for production.

## 4. Authentication Types

`server/src/modules/auth/auth.types.ts` contains:

- `SessionUser`: user fields used to create JWTs and sessions.
- `AuthClaims`: fields read from a verified JWT.
- `AuthResult`: login, registration, or refresh response shape.

The Express `Request` interface is augmented with an optional `auth` property. This lets authenticated middleware and route handlers read `req.auth` safely.

## 5. Access Token Flow

### Login

`POST /api/v1/auth/login`:

1. Zod validates the email, password, and portal.
2. MongoDB finds the user.
3. BCrypt compares the submitted password with the stored hash.
4. The portal role must match the user's role.
5. The server signs an access JWT.
6. The server creates a refresh session.
7. The refresh token is returned only in an HttpOnly cookie.
8. The access token and public user details are returned in JSON.

### Access Token Contents

The access JWT contains:

- `sub`: user ID.
- `role`: user role.
- `email`: user email.
- `exp`: expiration time.

The access token is short lived and is not stored in MongoDB.

### Protected Middleware

`requireAuth` reads:

```text
Authorization: Bearer <access-token>
```

It verifies the JWT signature and expiry, then places the decoded claims on `req.auth`.

`requireRoles` checks whether `req.auth.role` is allowed to call the route.

### Current User

`GET /api/v1/auth/me` requires an access token and returns the current user from MongoDB. Startup does not call it, because the refresh response already includes the user.

## 6. Refresh Token Flow

### Creation

The server generates a random opaque refresh token with `crypto.randomBytes`.

It stores SHA-256 hash of the token in MongoDB together with:

- User ID.
- Expiry date.
- Creation/update timestamps.

The browser never receives the stored hash. The server never stores the raw refresh token.

The refresh token cookie is:

- HttpOnly.
- Secure in production.
- SameSite `lax`.
- Scoped to `/api/v1/auth`.

### Refresh

`POST /api/v1/auth/refresh`:

1. Read the refresh token cookie.
2. Validate its format.
3. Hash it.
4. Find an unexpired matching MongoDB session.
5. Find the active user.
6. Create a new access token.
7. Generate a replacement refresh token.
8. Atomically replace the database hash and expiry.
9. Set the replacement refresh cookie.
10. Return the new access token and user.

Refresh token rotation means the old token cannot be used again after successful refresh.

### Logout

`POST /api/v1/auth/logout`:

1. Read the refresh cookie.
2. Hash it.
3. Delete its MongoDB session.
4. Clear the browser cookie.

Redux logout is then dispatched to clear the access token and user. An access JWT already issued remains usable until it expires unless server-side access-token revocation is added.

## 7. Registration

`POST /api/v1/auth/register/student`:

1. Zod validates the name, email, and password.
2. MongoDB rejects an existing email.
3. BCrypt hashes the password.
4. A user with role `student` is created.
5. Access and refresh tokens are issued.

## 8. Request Flow Examples

### Login

```text
LoginPage
  -> POST /api/v1/auth/login
  -> validate credentials
  -> issue access JWT
  -> create refresh session
  -> set HttpOnly refresh cookie
  -> return access token and user
  -> dispatch setSession
  -> navigate to dashboard
```

### Page Reload

```text
main.jsx
  -> POST /api/v1/auth/refresh
  -> refresh token cookie sent automatically
  -> rotate refresh token
  -> return access token and user
  -> dispatch setSession
  -> render routes
```

### Protected API Request

```text
Component
  -> RTK Query hook, such as useGetCoursesQuery
  -> axiosBaseQuery adds Authorization: Bearer <access-token>
  -> API middleware verifies access token
  -> return data
```

### Expired Access Token

```text
Protected API
  -> returns 401
  -> baseQueryWithReauth starts a refresh, or waits for the one in progress
  -> store the new access token
  -> retry protected API once
```

### Logout

```text
PortalLayout
  -> POST /api/v1/auth/logout
  -> delete refresh session
  -> clear refresh cookie
  -> dispatch logout
  -> clear the RTK Query cache
  -> redirect to login
```

## 9. Current Environment

The backend reads configuration from environment variables, including:

- `MONGO_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `PORT`
- `CLIENT_ORIGINS`
- `NODE_ENV`

Environment files and secret values must stay outside Git.

## 10. Security Notes

- Never return or expose the refresh token in JSON.
- Store only a refresh-token hash in MongoDB.
- Use HTTPS and `Secure` cookies in production.
- Use a strong, unique `JWT_SECRET`.
- Keep access tokens short lived.
- Rotate refresh tokens on every refresh.
- Delete refresh sessions on logout.
- Use exact origin and CORS configuration.
- Validate every request body and cookie.
- Avoid storing access tokens in localStorage.

## 11. Known Remaining Work

- Migrate `refreshToken.model.js` to TypeScript.
- Handle concurrent refresh calls across browser tabs. Calls within one tab already share a refresh.
- Set a short `JWT_EXPIRES_IN`. The default is one day.
- Add access-token revocation if immediate logout across all existing API calls is required.
- Add tests for login, refresh rotation, expired tokens, role authorization, and logout.
- Add CSRF protection for the refresh and logout cookie-authenticated endpoints when deployed cross-site.
- Do not expose MongoDB passwords, JWT secrets, or seed credentials in source control.

## 12. Learning Notes

### The Two Tokens

Think of a building with locked rooms:

- The access token is a day pass. It is shown at every door and expires.
- The refresh token is a membership card. It is only used at reception to get a new day pass.

|                        | Access token                            | Refresh token                 |
| ---------------------- | --------------------------------------- | ----------------------------- |
| Sent by                | Our code, in the `Authorization` header | The browser, in a cookie      |
| Sent to                | Every API request                       | Only `/api/v1/auth` addresses |
| Readable by JavaScript | Yes                                     | No                            |

### What a 401 Means

| Request         | Meaning                                          | Refresh? |
| --------------- | ------------------------------------------------ | -------- |
| `/courses`      | The access token is missing, invalid, or expired | Yes      |
| `/auth/login`   | Wrong email or password                          | No       |
| `/auth/refresh` | The session cannot be renewed                    | No       |

### Sharing One Refresh

A refresh token works only once. If two requests both refresh with the same cookie, the second can fail and log the user out.

The solution is to store the refresh promise in `alreadyRefreshing`, so other requests wait for it instead of starting their own:

- Store the promise first, then `await` it. Awaiting first gives another request time to start a second refresh.
- Keep the variable outside the function, so every call sees the same one.
- Clear it in `finally`, so it resets after success and failure.

To test it, set `JWT_EXPIRES_IN=10s`, wait for the token to expire, and trigger two different requests together. The Network tab should usually show one `refresh` call.

### RTK Query

- `builder.query` reads data. `builder.mutation` changes something.
- `providesTags` labels cached data. `invalidatesTags` marks that label as out of date, so active queries refetch.
- `.unwrap()` returns the data or throws the error, so `try/catch` works.
- When using `initiate()` outside a component, clean up a query with `.unsubscribe()` and a mutation with `.reset()`.
- Slices hold client state, such as the session. RTK Query holds server data, such as courses.

### Debugging

- For a blank or stuck page, check the browser console first. Read the message, then the file and line.
- Passing lint and build does not prove that the app works. Open the page and test it.
- Vite uses the next free port if 5173 is taken, so check the address it prints.

## 13. Commit Messages

Format: `type(area): what the commit does`

| Type       | Use it for                              |
| ---------- | --------------------------------------- |
| `feat`     | A new feature                           |
| `fix`      | A bug fix                               |
| `refactor` | Restructuring without changing behavior |
| `docs`     | Documentation only                      |

Example: `feat(courses): add createCourse endpoint`

- Write it as an instruction. It should complete the sentence "This commit will..."
- Commit after each small working step.
- Run `git status` first and check that no `.env` file is included.
- Avoid `git push -f`, which can overwrite work on GitHub.
