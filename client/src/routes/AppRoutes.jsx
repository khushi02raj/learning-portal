import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import PageLoader from "../components/common/PageLoader";
import PortalLayout from "../layouts/PortalLayout";
import { useSelector } from "react-redux";
import { getIsLoggedIn } from "../store/auth/selector";
import LoginPage from "../pages/auth/LoginPage";
import NotFoundPage from "../pages/shared/NotFoundPage";
import DashboardPage from "../pages/shared/DashboardPage";
import CoursesPage from "../pages/manager/CoursesPage";
import CreateCoursePage from "../pages/manager/CreateCoursePage";
import EditCoursePage from "../pages/manager/EditCoursePage";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";
import { COURSE_EDITORS } from "../constants/roles";

const ComponentPreviewPage = import.meta.env.DEV
  ? lazy(() => import("../pages/dev/ComponentPreviewPage"))
  : null;

function PublicOnlyRoute({ children }) {
  const isAuthenticated = useSelector(getIsLoggedIn);
  return isAuthenticated ? <Navigate to="/" replace /> : children;
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <PublicOnlyRoute>
              <LoginPage />
            </PublicOnlyRoute>
          }
        />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <PortalLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route
            path="courses"
            element={
              <RoleRoute allowedRoles={COURSE_EDITORS}>
                <CoursesPage />
              </RoleRoute>
            }
          />
          <Route
            path="courses/new"
            element={
              <RoleRoute allowedRoles={COURSE_EDITORS}>
                <CreateCoursePage />
              </RoleRoute>
            }
          />
          <Route
            path="courses/:courseId/edit"
            element={
              <RoleRoute allowedRoles={COURSE_EDITORS}>
                <EditCoursePage />
              </RoleRoute>
            }
          />
        </Route>

        {ComponentPreviewPage && (
          <Route
            path="/ui-preview"
            element={
              <Suspense fallback={<PageLoader />}>
                <ComponentPreviewPage />
              </Suspense>
            }
          />
        )}

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
