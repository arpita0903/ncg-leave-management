import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

// Components
import Login from "./components/Login";
import Header from "./components/Header";
import EmployeeDashboard from "./components/EmployeeDashboard";
import ManagerDashboard from "./components/ManagerDashboard";

function App() {
  const currentUser = useSelector((state) => state.user.currentUser);

  // Protected Route component
  const ProtectedRoute = ({ children, allowedRoles }) => {
    if (!currentUser) {
      return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
      return <Navigate to="/" replace />;
    }

    return children;
  };

  return (
    <div className="bg-gray-50 min-h-screen text-gray-900">
      <Router>
        <div className="App">
          {currentUser && <Header />}

          <Routes>
            <Route
              path="/login"
              element={currentUser ? <Navigate to="/" replace /> : <Login />}
            />

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  {currentUser?.role === "employee" ? (
                    <EmployeeDashboard />
                  ) : (
                    <ManagerDashboard />
                  )}
                </ProtectedRoute>
              }
            />

            <Route
              path="/manager"
              element={
                <ProtectedRoute allowedRoles={["manager", "admin"]}>
                  <ManagerDashboard />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
