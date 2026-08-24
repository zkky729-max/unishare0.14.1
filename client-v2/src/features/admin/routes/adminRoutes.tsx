import {
  Routes,
  Route,
} from "react-router-dom";

// Admin Layout
import AdminLayout from "../components/AdminLayout";

// Admin Pages
import AdminDashboardPage from "../pages/AdminDashboardPage";
import UsersManagementPage from "../pages/UsersManagementPage";
import SubjectsManagementPage from "../pages/SubjectsManagementPage";
import RoleHistoryPage from "../pages/RoleHistoryPage";
import TestAdminPage from "../pages/TestAdminPage";

export default function AdminRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={<AdminLayout />}
      >

        {/* =========================
            Dashboard
        ========================= */}

        <Route
          index
          element={<AdminDashboardPage />}
        />

        {/* =========================
            Users
        ========================= */}

        <Route
          path="users"
          element={<UsersManagementPage />}
        />

        {/* =========================
            Subjects
        ========================= */}

        <Route
          path="subjects"
          element={<SubjectsManagementPage />}
        />

        {/* =========================
            Role History
        ========================= */}

        <Route
          path="role-history"
          element={<RoleHistoryPage />}
        />

        {/* =========================
            Test
        ========================= */}

        <Route
          path="test"
          element={<TestAdminPage />}
        />

      </Route>
    </Routes>
  );
}