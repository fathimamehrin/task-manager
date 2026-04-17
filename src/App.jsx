import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Routes, Route, Navigate } from "react-router-dom";

import { listenAuthState } from "./redux/slices/authSlice";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import TaskForm from "./pages/TaskForm";

import ProtectedRoute from "./routes/ProtectedRoute";

export default function App() {
  const dispatch = useDispatch();

  // 🔥 AUTH LISTENER (RUNS ONCE)
  useEffect(() => {
    dispatch(listenAuthState());
  }, [dispatch]);

  return (
    <Routes>

      {/* DEFAULT ROUTE → redirect to login */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* PUBLIC ROUTES */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* PROTECTED ROUTES */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/task/:id?"
        element={
          <ProtectedRoute>
            <TaskForm />
          </ProtectedRoute>
        }
      />

      {/* FALLBACK ROUTE (IMPORTANT) */}
      <Route path="*" element={<Navigate to="/login" />} />

    </Routes>
  );
}