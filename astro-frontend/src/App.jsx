import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { useContext } from "react";

import { AuthContext } from "./context/AuthContext";

import Home from "./pages/Home";

import Login from "./pages/auth/Login";

import Dashboard from "./pages/user/Dashboard";

import AdminDashboard from "./pages/admin/AdminDashboard";

import AstrologerDashboard from "./pages/astrologer/AstrologerDashboard";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  const { user } = useContext(AuthContext);

  return (

    <BrowserRouter>

      <Routes>

        {/* Home Page */}

        <Route
          path="/"
          element={<Home />}
        />

        {/* Login Page */}

        <Route
          path="/login"
          element={<Login />}
        />

        {/* User Dashboard */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute
              user={user}
              role="user"
            >
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute
              user={user}
              role="admin"
            >
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Astrologer Dashboard */}

        <Route
          path="/astrologer"
          element={
            <ProtectedRoute
              user={user}
              role="astrologer"
            >
              <AstrologerDashboard />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;