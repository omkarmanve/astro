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

import Profile from "./pages/astrologer/Profile";

import MyChats from "./pages/astrologer/MyChats";

import Earnings from "./pages/astrologer/Earnings";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  const { user } =
    useContext(AuthContext);

  return (

    <BrowserRouter>

      <Routes>

        {/* HOME */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* LOGIN */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* USER DASHBOARD */}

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


        {/* ADMIN DASHBOARD */}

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


        {/* ASTROLOGER DASHBOARD */}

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
        >

          {/* PROFILE */}

          <Route
            path="profile"
            element={<Profile />}
          />


          {/* CHATS */}

          <Route
            path="chats"
            element={<MyChats />}
          />


          {/* EARNINGS */}

          <Route
            path="earnings"
            element={<Earnings />}
          />

        </Route>

      </Routes>

    </BrowserRouter>

  );
}

export default App;