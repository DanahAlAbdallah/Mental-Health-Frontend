import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";

import TherapistsPage from "./pages/therapist/TherapistsPage";
import TherapistDetailPage from "./pages/therapist/TherapistDetailPage";
import ProfileReminder from "./components/ProfileReminder";
import Profile from "./pages/Profile";
import TherapistRoute from "./components/TherapitRoute";
import DashboardLayout from "./pages/dashboard/DashboardLayout";
import Overview from "./pages/dashboard/Overview";
import MyArticles from "./pages/dashboard/MyArticles";
import MyAvailability from "./pages/dashboard/MyAvailability";
import MySessions from "./pages/dashboard/MySessions";
import ArticleForm from "./pages/dashboard/ArticleForm";

import ClientRoute from "./components/ClientRoute";
import MyBookings from "./pages/MyBookings";
import RequireAuth from "./components/RequireAuth";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import SessionDetails from "./pages/sessions/SessionDetails";
import ArticleDetailPage from "./pages/articles/ArticleDetailPage";
import ArticlesPage from "./pages/articles/ArticlesPage";
import LandingPage from "./pages/landing/LandingPage";
import VerifyEmail from "./pages/auth/VerifyEmail";
import { useAuth } from "./context/AuthContext";

function App() {
  const location = useLocation();
  const { user } = useAuth();
  const sidebarPages = ["/profile", "/articles", "/therapists"];

  const showNavbar =
    location.pathname !== "/login" &&
    location.pathname !== "/signup" &&
    user?.role !== "therapist" &&
    !(user && sidebarPages.includes(location.pathname));

  return (
    <>
      {showNavbar && <Navbar />}
      <ProfileReminder />

      <Routes>
        {/* LANDING PAGE */}
        <Route path="/" element={<LandingPage />} />

        {/* AUTH */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* SHARED PAGES - CLIENTS AND THERAPISTS */}
        <Route element={<DashboardLayout />}>
          <Route element={<RequireAuth />}>
            <Route path="/profile" element={<Profile />} />
          </Route>

          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/therapists" element={<TherapistsPage />} />
        </Route>

        {/* ARTICLE DETAILS */}
        <Route path="/articles/:id" element={<ArticleDetailPage />} />

        {/* THERAPIST DETAILS */}
        <Route path="/therapists/:id" element={<TherapistDetailPage />} />

        {/* THERAPIST DASHBOARD */}
        <Route element={<TherapistRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="articles" element={<MyArticles />} />
            <Route path="articles/new" element={<ArticleForm />} />
            <Route path="articles/:id/edit" element={<ArticleForm />} />
            <Route path="sessions" element={<MySessions />} />
            <Route path="availability" element={<MyAvailability />} />
            <Route path="sessions/:id" element={<SessionDetails />} />
          </Route>
        </Route>

        {/* CLIENT ROUTES */}
        <Route element={<ClientRoute />}>
          <Route path="/my-sessions" element={<MyBookings />} />
          <Route path="/my-sessions/:id" element={<SessionDetails />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
