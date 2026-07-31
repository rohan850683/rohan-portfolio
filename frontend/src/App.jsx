import { Navigate, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import PortfolioEditor from "./pages/PortfolioEditor";
import AnimationSettings from "./pages/AnimationSettings";
import ResumeManager from "./pages/ResumeManager";
import ProtectedRoute from "./components/admin/ProtectedRoute";
import { AdminAuthProvider } from "./context/AdminAuthContext";

const App = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route
      path="/admin/*"
      element={
        <AdminAuthProvider>
          <Routes>
            <Route index element={<Navigate to="login" replace />} />
            <Route path="login" element={<AdminLogin />} />
            <Route
              path="dashboard"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="editor"
              element={
                <ProtectedRoute>
                  <PortfolioEditor />
                </ProtectedRoute>
              }
            />
            <Route
              path="animations"
              element={
                <ProtectedRoute>
                  <AnimationSettings />
                </ProtectedRoute>
              }
            />
            <Route
              path="resume"
              element={
                <ProtectedRoute>
                  <ResumeManager />
                </ProtectedRoute>
              }
            />
          </Routes>
        </AdminAuthProvider>
      }
    />
  </Routes>
);

export default App;
