import { Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";

import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import SchoolsPage from "../pages/SchoolsPage";
import CoursesPage from "../pages/CoursesPage";
import ContactPage from "../pages/ContactPage";

import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import VerifyEmailPage from "../pages/auth/VerifyEmailPage";
import VerificationSuccessPage from "../pages/auth/VerificationSuccessPage";
import VerificationExpiredPage from "../pages/auth/VerificationExpiredPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "../pages/auth/ResetPasswordPage";

import StudentGuidePage from "../pages/onboarding/StudentGuidePage";
import ProfileSetupPage from "../pages/onboarding/ProfileSetupPage";
import StudentIDCardPage from "../pages/onboarding/StudentIDCardPage";

import StudentDashboardPage from "../pages/student/StudentDashboardPage";
import StudentProfilePage from "../pages/student/StudentProfilePage";
import StudentLearningPage from "../pages/student/StudentLearningPage";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Website */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/schools" element={<SchoolsPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>

      {/* Authentication */}
      <Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route
          path="/verification-success"
          element={<VerificationSuccessPage />}
        />
        <Route
          path="/verification-expired"
          element={<VerificationExpiredPage />}
        />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Route>

      {/* Onboarding */}
      <Route>
        <Route path="/student-guide" element={<StudentGuidePage />} />
        <Route path="/profile-setup" element={<ProfileSetupPage />} />
        <Route path="/student-id" element={<StudentIDCardPage />} />
      </Route>

      {/* Students Pages */}
      <Route>
        <Route path="/dashboard" element={<StudentDashboardPage />} />
        <Route path="/profile" element={<StudentProfilePage />} />
        <Route path="/Learning" element={<StudentLearningPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
