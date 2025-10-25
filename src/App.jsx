// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Login from "./modules/auth/Login";
import Register from "./modules/auth/Register";
import Students from "./modules/students/StudentList";
import AddStudent from "./modules/students/AddStudent";
import Faculty from "./modules/faculty/FacultyList";
import Courses from "./modules/courses/CourseList";
import Attendance from "./modules/attendance/AttendanceDashboard";
import Exams from "./modules/exams/ExamList";
import Fees from "./modules/fees/FeesList";
import Library from "./modules/library/LibraryCatalog";
import Timetable from "./modules/timetable/TimetableView";
import Hostel from "./modules/hostel/HostelList";
import Transport from "./modules/transport/TransportList";
import Communication from "./modules/communication/Announcements";
import Admin from "./modules/admin/AdminStats";
import { AuthProvider, useAuth } from "./context/AuthContext";
import "tailwindcss";
import "./index.css";

// Private Route Component
function PrivateRoute({ children, roles }) {
  const { token, user } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  if (roles && roles.length && !roles.includes(user?.role))
    return <Navigate to="/students" replace />;
  return children;
}

// App Routes
function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/students"
        element={
          <PrivateRoute>
            <Students />
          </PrivateRoute>
        }
      />
      <Route
        path="/students/add"
        element={
          <PrivateRoute roles={["admin", "faculty"]}>
            <AddStudent />
          </PrivateRoute>
        }
      />
      <Route
        path="/faculty"
        element={
          <PrivateRoute roles={["admin"]}>
            <Faculty />
          </PrivateRoute>
        }
      />
      <Route
        path="/courses"
        element={
          <PrivateRoute>
            <Courses />
          </PrivateRoute>
        }
      />
      <Route
        path="/attendance"
        element={
          <PrivateRoute>
            <Attendance />
          </PrivateRoute>
        }
      />
      <Route
        path="/exams"
        element={
          <PrivateRoute>
            <Exams />
          </PrivateRoute>
        }
      />
      <Route
        path="/fees"
        element={
          <PrivateRoute>
            <Fees />
          </PrivateRoute>
        }
      />
      <Route
        path="/library"
        element={
          <PrivateRoute>
            <Library />
          </PrivateRoute>
        }
      />
      <Route
        path="/timetable"
        element={
          <PrivateRoute>
            <Timetable />
          </PrivateRoute>
        }
      />
      <Route
        path="/hostel"
        element={
          <PrivateRoute>
            <Hostel />
          </PrivateRoute>
        }
      />
      <Route
        path="/transport"
        element={
          <PrivateRoute>
            <Transport />
          </PrivateRoute>
        }
      />
      <Route
        path="/communication"
        element={
          <PrivateRoute>
            <Communication />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <PrivateRoute roles={["admin"]}>
            <Admin />
          </PrivateRoute>
        }
      />

      {/* Redirect unknown routes */}
      <Route path="*" element={<Navigate to="/students" replace />} />
    </Routes>
  );
}

// App Layout
function AppLayout() {
  const { token } = useAuth();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="flex h-screen">
      {/* Sidebar only visible when logged in */}
      {token && <Sidebar initialDark={dark} />}
      <main className="flex-1 overflow-auto bg-gray-100 dark:bg-gray-900 p-6">
        <AppRoutes />
      </main>
    </div>
  );
}

// Main App
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppLayout />
      </AuthProvider>
    </BrowserRouter>
  );
}
