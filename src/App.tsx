import { createBrowserRouter, RouterProvider, Outlet, Navigate } from "react-router";
import { useLocation } from "react-router";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import { ToastProvider } from "./components/Toast";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import DiscoverPage from "./pages/DiscoverPage";
import SearchPage from "./pages/SearchPage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import MyMoviesPage from "./pages/MyMoviesPage";
import SeeAllPage from "./pages/SeeAllPage";
import MovieRequestPage from "./pages/MovieRequestPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import ErrorPage from "./pages/ErrorPage";

import AdminGate from "./admin/AdminGate";
import DashboardPage from "./admin/DashboardPage";
import UsersPage from "./admin/UsersPage";
import MoviesAdminPage from "./admin/MoviesAdminPage";
import RequestsPage from "./admin/RequestsPage";
import SystemPage from "./admin/SystemPage";
import ActivityLogPage from "./admin/ActivityLogPage";
import { UserAvatarProvider } from "./context/UserAvatarContext";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./context/AuthContext";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

function AppLayout() {
  return (
    <ToastProvider>
      <ScrollToTop />
      <Navbar />
      <main className="pt-16">
        <Outlet />
      </main>
    </ToastProvider>
  );
}

function AdminRoot() {
  return <ToastProvider><ScrollToTop /><AdminGate /></ToastProvider>;
}

function RequireAuth() {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-[50vh]" />;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    errorElement: <ErrorPage />,
    children: [
      { index: true, Component: HomePage },
      { path: "discover", Component: DiscoverPage },
      { path: "search", Component: SearchPage },
      { path: "movie/:id", Component: MovieDetailsPage },
      {
        element: <RequireAuth />,
        children: [
          { path: "my-movies", Component: MyMoviesPage },
          { path: "see-all/:slug", Component: SeeAllPage },
          { path: "recommend", Component: MovieRequestPage },
          { path: "profile", Component: ProfilePage },
          { path: "settings", Component: SettingsPage },
        ],
      },
    ],
  },
  { path: "/login", Component: LoginPage, errorElement: <ErrorPage /> },
  { path: "/register", Component: RegisterPage, errorElement: <ErrorPage /> },
  {
    path: "/admin",
    Component: AdminRoot,
    errorElement: <ErrorPage />,
    children: [
      { index: true, Component: DashboardPage },
      { path: "users", Component: UsersPage },
      { path: "movies", Component: MoviesAdminPage },
      { path: "requests", Component: RequestsPage },
      { path: "system", Component: SystemPage },
      { path: "activity", Component: ActivityLogPage },
    ],
  },
]);

export default function App() {
  return <AuthProvider><UserAvatarProvider><RouterProvider router={router} /></UserAvatarProvider></AuthProvider>;
}
