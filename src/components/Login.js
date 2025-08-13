import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentUser } from "../features/user/userSlice";
import { setCurrentUser as setLeaveCurrentUser } from "../features/leave/leaveSlice";
import logo  from "../images/NCG_logo.png"

const Login = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);
  const [selectedUserId, setSelectedUserId] = useState("");


  const handleLogin = () => {
    if (selectedUserId) {
      const user = users.find((u) => u.id === selectedUserId);
      dispatch(setCurrentUser(user));
      dispatch(setLeaveCurrentUser(user));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-blue-50 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        
        {/* Logo */}
        <div className="flex justify-center items-center mx-auto rounded-lg shadow-lg mb-6 bg-gray-300 w-fit">
          <img
            src={logo}
            alt="Company Logo"
            className="h-12"
          />
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-bold text-gray-800 text-center">
          Leave Management
        </h1>
        <p className="text-gray-500 text-center mt-1 mb-8">
          Select your account to get started
        </p>

        {/* Select User */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select User
          </label>
          <select
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">Select User</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} – {user.role} ({user.department})
              </option>
            ))}
          </select>
        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          disabled={!selectedUserId}
          className={`w-full py-3 rounded-lg text-white font-medium transition-all ${
            selectedUserId
              ? "bg-indigo-600 hover:bg-indigo-700"
              : "bg-indigo-300 cursor-not-allowed"
          }`}
        >
          Login
        </button>

        {/* Footer */}
        <p className="mt-6 text-xs text-gray-400 text-center">
          © {new Date().getFullYear()} NCG
        </p>
      </div>
    </div>
  );
};

export default Login;
