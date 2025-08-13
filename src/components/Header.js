import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/user/userSlice";
import { logout as logoutLeave } from "../features/leave/leaveSlice";
import { FiUser, FiLogOut, FiClipboard, FiMenu, FiX } from "react-icons/fi";

const Header = () => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(logoutLeave());
    setMenuOpen(false);
  };

  if (!currentUser) return null;

  return (
    <header className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Title */}
          <div className="flex items-center space-x-2 text-lg sm:text-xl font-bold">
            <FiClipboard className="text-white text-xl" />
            <span>Leave Management</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center bg-blue-500 px-3 py-1 rounded-full text-sm">
              <FiUser className="text-white mr-2" />
              <span>
                {currentUser?.name}{" "}
                <span className="opacity-80">
                  ({currentUser?.department})
                </span>
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm font-medium transition"
            >
              <FiLogOut className="mr-2" />
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden text-white text-2xl focus:outline-none"
          >
            <FiMenu />
          </button>
        </div>
      </div>

      {/* Mobile Slide Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-blue-700 text-white shadow-lg transform transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden z-50`}
      >
        {/* Close button */}
        <div className="flex justify-between items-center p-4 border-b border-blue-500">
          <h2 className="font-semibold text-lg">Menu</h2>
          <button onClick={() => setMenuOpen(false)} className="text-2xl">
            <FiX />
          </button>
        </div>

        {/* User Info */}
        <div className="flex flex-col items-center p-6 space-y-2">
          <FiUser className="text-white text-4xl" />
          <p className="text-center font-medium">
            {currentUser?.name}{" "}
            <span className="opacity-80">({currentUser?.department})</span>
          </p>
        </div>

        {/* Logout Button */}
        <div className="px-6">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center bg-red-500 hover:bg-red-600 px-3 py-2 rounded-md text-sm font-medium transition"
          >
            <FiLogOut className="mr-2" />
            Logout
          </button>
        </div>
      </div>

      {/* Overlay when menu is open */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;
