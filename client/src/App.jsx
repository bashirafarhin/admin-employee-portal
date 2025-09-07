import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";

import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import RootLayout from "./components/layout/RootLayout";
import AddStudent from "./pages/AddStudent";
import RedirectBasedOnRole from "./routes/RedirectBasedOnRole";

function App() {
  return (
      <Router>
        <AuthProvider>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<Login />} />

          {/* Root Redirect Route */}
          <Route path="/" element={<RedirectBasedOnRole />} />

          {/* Admin Routes */}
          <Route element={<RootLayout />}>
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/add-student"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <AddStudent />
                </ProtectedRoute>
              }
            />
            <Route
            path="/student/:id"
            element={
              <ProtectedRoute>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<RedirectBasedOnRole />} />
        </Routes>
        </AuthProvider>
      </Router>
  );
}

export default App;
