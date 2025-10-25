import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Users,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  FileText,
  CreditCard,
  Library,
  Calendar,
  Home,
  Bus,
  MessageSquare,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Sidebar = ({ initialCollapsed = false }) => {
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  const [activeItem, setActiveItem] = useState("/students");
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const navItems = [
    { path: "/students", label: "Students", icon: Users },
    { path: "/faculty", label: "Faculty", icon: GraduationCap },
    { path: "/courses", label: "Courses", icon: BookOpen },
    { path: "/attendance", label: "Attendance", icon: ClipboardCheck },
    { path: "/exams", label: "Exams", icon: FileText },
    { path: "/fees", label: "Fees", icon: CreditCard },
    { path: "/library", label: "Library", icon: Library },
    { path: "/timetable", label: "Timetable", icon: Calendar },
    { path: "/hostel", label: "Hostel", icon: Home },
    { path: "/transport", label: "Transport", icon: Bus },
    { path: "/communication", label: "Communication", icon: MessageSquare },
    { path: "/admin", label: "Admin", icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside
      className={`${
        collapsed ? "w-20" : "w-72"
      } bg-white border-r border-gray-200 transition-all duration-300 flex flex-col h-screen`}
    >
      {/* Header */}
      <div className="p-5 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  College ERP
                </h1>
                <p className="text-xs text-gray-500">Management System</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-all duration-200 hover:scale-105"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4 text-gray-600" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-gray-600" />
            )}
          </button>
        </div>

        {!collapsed && user && (
          <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {user.name}
              </p>
              <p className="text-xs text-gray-500 capitalize flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                {user.role}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 overflow-y-auto">
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeItem === item.path;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setActiveItem(item.path)}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group w-full ${
                  active
                    ? "bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 shadow-sm"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
                title={collapsed ? item.label : ""}
              >
                <Icon
                  className={`w-5 h-5 flex-shrink-0 ${
                    active ? "text-blue-600" : "text-gray-500"
                  }`}
                />
                {!collapsed && (
                  <span className="font-medium text-sm flex-1 text-left">
                    {item.label}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 w-full hover:bg-red-50 text-red-600 ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && (
            <span className="font-medium text-sm flex-1 text-left">Logout</span>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
