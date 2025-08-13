import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { applyLeave } from "../features/leave/leaveSlice";
import { FaCalendarAlt, FaTimes } from "react-icons/fa"; // ✅ Icons

const LeaveApplication = ({ onClose }) => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  const loading = useSelector((state) => state.leave.loading);
  const error = useSelector((state) => state.leave.error);

  const initialState = {
    leaveType: "",
    startDate: "",
    endDate: "",
    reason: "",
  }

  const [formData, setFormData] = useState(initialState);

  const [errors, setErrors] = useState({});

  const leaveTypes = [
    "Casual Leave",
    "Sick Leave",
    "Personal Leave",
    "Maternity Leave",
    "Paternity Leave",
    "Bereavement Leave",
  ];

  const validateForm = () => {
    let newErrors = {};

    if (!formData.leaveType) newErrors.leaveType = "Please select a leave type.";
    if (!formData.startDate) newErrors.startDate = "Please select a start date.";
    if (!formData.endDate) newErrors.endDate = "Please select an end date.";
    if (formData.startDate && formData.endDate && formData.endDate < formData.startDate) {
      newErrors.endDate = "End date cannot be before start date.";
    }
    if (!formData.reason.trim()) newErrors.reason = "Please enter a reason for leave.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const leaveData = {
      employeeId: currentUser.id,
      employeeName: currentUser.name,
      leaveType: formData.leaveType,
      startDate: formData.startDate,
      endDate: formData.endDate,
      reason: formData.reason,
    };

    await dispatch(applyLeave(leaveData));

    handleClose();
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    setErrors((prev) => ({ ...prev, [field]: "" }));

    if (field === "startDate" && formData.endDate && value > formData.endDate) {
      setFormData((prev) => ({ ...prev, endDate: "" }));
    }
    if (field === "endDate" && formData.startDate && value < formData.startDate) {
      setFormData((prev) => ({ ...prev, startDate: "" }));
    }
  };

  const handleClose = () => {
    setFormData(initialState);
    setErrors({});
    onClose();
  };


  return (
    <div className="bg-white rounded-lg shadow py-4 px-6">
      {/* Header with Icon */}
      <div className="flex justify-between items-center border-b pb-3 mb-4">
        <div className="flex items-center gap-2">
          <FaCalendarAlt className="text-indigo-600 text-lg" />
          <h2 className="text-lg font-semibold text-gray-800">Apply for Leave</h2>
        </div>
        {onClose && (
          <button
            onClick={handleClose}
            className="p-1 text-gray-500 hover:text-gray-800"
          >
            <FaTimes className="text-lg" />
          </button>
        )}
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Leave Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Leave Type
          </label>
          <select
            value={formData.leaveType}
            onChange={(e) => handleInputChange("leaveType", e.target.value)}
            className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none ${errors.leaveType ? "border-red-500" : "border-gray-300"
              }`}
          >
            <option value="">Select Leave Type</option>
            {leaveTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.leaveType && (
            <p className="text-red-500 text-sm mt-1">{errors.leaveType}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Start Date
          </label>
          <input
            type="date"
            value={formData.startDate}
            onChange={(e) => { handleInputChange("startDate", e.target.value); setErrors({}) }}
            max={formData?.endDate}
            min={new Date().toISOString().split("T")[0]}
            className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none ${errors.startDate ? "border-red-500" : "border-gray-300"
              }`}
          />
          {errors.startDate && (
            <p className="text-red-500 text-sm mt-1">{errors.startDate}</p>
          )}
        </div>

        {/* End Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            End Date
          </label>
          <input
            type="date"
            value={formData.endDate}
            onClick={() => {
              if (!formData.startDate) {
                setErrors((prev) => ({
                  ...prev,
                  endDate: "Please select a Start Date first",
                }));
              }
            }}
            onChange={(e) => {
              if (!formData.startDate) {
                setErrors((prev) => ({
                  ...prev,
                  endDate: "Please select a Start Date first",
                }));
                return;
              }
              handleInputChange("endDate", e.target.value);
            }}
            min={formData.startDate || new Date().toISOString().split("T")[0]} // disable before start date
            className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none ${errors.endDate ? "border-red-500" : "border-gray-300"
              }`}
          />
          {errors.endDate && (
            <p className="text-red-500 text-sm mt-1">{errors.endDate}</p>
          )}
        </div>

        {/* Reason */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Reason for Leave
          </label>
          <textarea
            rows={4}
            value={formData.reason}
            onChange={(e) => handleInputChange("reason", e.target.value)}
            className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none ${errors.reason ? "border-red-500" : "border-gray-300"
              }`}
          ></textarea>
          {errors.reason && (
            <p className="text-red-500 text-sm mt-1">{errors.reason}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded-lg font-medium text-white transition-colors ${loading
            ? "bg-indigo-300 cursor-not-allowed"
            : "bg-indigo-600 hover:bg-indigo-700"
            }`}
        >
          {loading ? "Submitting..." : "Submit Leave Request"}
        </button>
      </form>
    </div>
  );
};

export default LeaveApplication;
