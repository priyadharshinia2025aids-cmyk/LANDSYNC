import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ToastProvider } from "./components/ui/Toast";
import { useAuth } from "./hooks/useAuth";
import { AppShell } from "./components/layout/AppShell";
import { getDashboardRoute } from "./contexts/AuthContext";

// Pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import StatusTracker from "./pages/applications/StatusTracker";
import CitizenDashboard from "./pages/dashboards/CitizenDashboard";
import OfficerDashboard from "./pages/dashboards/OfficerDashboard";
import AdminDashboard from "./pages/dashboards/AdminDashboard";
import GISExplorer from "./pages/gis/GISExplorer";
import ParcelSearch from "./pages/parcels/ParcelSearch";
import ParcelProfile from "./pages/parcels/ParcelProfile";
import DocumentUpload from "./pages/documents/DocumentUpload";
import ApplicationList from "./pages/applications/ApplicationList";
import ApplicationDetail from "./pages/applications/ApplicationDetail";
import NewApplication from "./pages/applications/NewApplication";
import VerificationPanel from "./pages/verification/VerificationPanel";
import CaseList from "./pages/officer/CaseList";
import CaseReview from "./pages/officer/CaseReview";
import UserManagement from "./pages/admin/UserManagement";
import DataSources from "./pages/admin/DataSources";
import AuditLogs from "./pages/admin/AuditLogs";
import SystemSettings from "./pages/admin/SystemSettings";
import NotificationCenter from "./pages/notifications/NotificationCenter";
import ProfilePage from "./pages/profile/ProfilePage";
import HelpPage from "./pages/help/HelpPage";

function ProtectedRoute({ children, roles }: { children: React.ReactNode; roles?: string[] }) {
  const { isAuthenticated, user, isLoading } = useAuth();
  if (isLoading) return <div className="flex items-center justify-center h-screen text-gray-400 text-sm">Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles && user && !roles.includes(user.role)) return <Navigate to={getDashboardRoute(user.role)} replace />;
  return <>{children}</>;
}

function RoleDashboard() {
  const { user } = useAuth();
  if (!user) return null;
  if (user.role === "officer") return <OfficerDashboard />;
  if (user.role === "admin" || user.role === "superadmin") return <AdminDashboard />;
  return <CitizenDashboard />;
}

function AppRoutes() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <div className="flex items-center justify-center h-screen text-gray-400 text-sm">Loading...</div>;

  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/track" element={<StatusTracker />} />

      {/* Protected authenticated shell */}
      <Route element={<ProtectedRoute><AppShell /></ProtectedRoute>}>
        <Route path="/dashboard" element={<RoleDashboard />} />
        <Route path="/gis" element={<GISExplorer />} />
        <Route path="/parcels" element={<ParcelSearch />} />
        <Route path="/parcels/:id" element={<ParcelProfile />} />
        <Route path="/documents" element={<DocumentUpload />} />
        <Route path="/applications" element={<ApplicationList />} />
        <Route path="/applications/new" element={<NewApplication />} />
        <Route path="/applications/:id" element={<ApplicationDetail />} />
        <Route path="/verify" element={<VerificationPanel />} />
        <Route path="/notifications" element={<NotificationCenter />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/help" element={<HelpPage />} />

        {/* Officer routes */}
        <Route path="/officer/cases" element={<ProtectedRoute roles={["officer", "admin", "superadmin"]}><CaseList /></ProtectedRoute>} />
        <Route path="/officer/cases/:id" element={<ProtectedRoute roles={["officer", "admin", "superadmin"]}><CaseReview /></ProtectedRoute>} />

        {/* Admin routes */}
        <Route path="/admin" element={<ProtectedRoute roles={["admin", "superadmin"]}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute roles={["admin", "superadmin"]}><UserManagement /></ProtectedRoute>} />
        <Route path="/admin/sources" element={<ProtectedRoute roles={["admin", "superadmin"]}><DataSources /></ProtectedRoute>} />
        <Route path="/admin/audit" element={<ProtectedRoute roles={["admin", "superadmin"]}><AuditLogs /></ProtectedRoute>} />
        <Route path="/admin/settings" element={<ProtectedRoute roles={["admin", "superadmin"]}><SystemSettings /></ProtectedRoute>} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
