import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import LeaveApplication from "./LeaveApplication";
import LeaveHistory from "./LeaveHistory";
import { FaRegCalendarCheck, FaHourglassHalf, FaCalendarTimes } from "react-icons/fa";

const EmployeeDashboard = () => {
  const currentUser = useSelector((state) => state.user.currentUser);
  const [isLeaveFormOpen, setIsLeaveFormOpen] = useState(false);

  const onClose = () => {
    setIsLeaveFormOpen(false)
  }

  useEffect(() => {
    document.body.style.overflow = isLeaveFormOpen ? "hidden" : "auto";
  }, [isLeaveFormOpen]);

  return (
    <div className="relative min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="bg-white shadow-sm rounded-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Welcome, {currentUser?.name} 👋
          </h1>
          <p className="text-gray-500 mt-1">
            Employee ID: <span className="font-medium">{currentUser?.id}</span> |{" "}
            Department:{" "}
            <span className="font-medium">{currentUser?.department}</span>
          </p>
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {/* Available Leaves */}
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <div className="flex justify-center mb-2">
              <FaRegCalendarCheck className="text-green-600 text-3xl" />
            </div>
            <p className="text-sm font-bold text-gray-500">Available Leaves</p>
            <p className="text-2xl font-bold text-green-600">12</p>
          </div>

          {/* Pending Requests */}
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <div className="flex justify-center mb-2">
              <FaHourglassHalf className="text-yellow-500 text-3xl" />
            </div>
            <p className="text-sm font-bold text-gray-500">Pending Requests</p>
            <p className="text-2xl font-bold text-yellow-500">2</p>
          </div>

          {/* Leaves Taken */}
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <div className="flex justify-center mb-2">
              <FaCalendarTimes className="text-red-500 text-3xl" />
            </div>
            <p className="text-sm font-bold text-gray-500">Leaves Taken</p>
            <p className="text-2xl font-bold text-red-500">8</p>
          </div>
        </div>


        {/* Leave History */}
        <div className="bg-white rounded-lg shadow px-6 py-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Leave History
            </h2>
            <button
              onClick={() => setIsLeaveFormOpen(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Apply for Leave
            </button>
          </div>
          <LeaveHistory />
        </div>
      </div>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-40 transition-opacity duration-300 ${isLeaveFormOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        onClick={() => setIsLeaveFormOpen(false)}
      ></div>

      {/* Slide-over Panel */}
      <div
        className={`fixed right-0 top-0 h-full w-full sm:w-[450px] bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${isLeaveFormOpen ? "translate-x-0" : "translate-x-full"
          } overflow-y-auto`}
      >
        {/* <div className="flex justify-between items-center border-b px-6 py-3 sticky top-0 bg-white z-10">
          <h3 className="text-lg font-semibold">Request Leave</h3>
          <button
            onClick={() => setIsLeaveFormOpen(false)}
            className="text-gray-500 hover:text-gray-800"
          >
            ✕
          </button>
        </div> */}
        <div className="p-6">
          <LeaveApplication onClose={onClose} />
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
