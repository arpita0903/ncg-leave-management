import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLeaves, updateLeaveStatus } from "../features/leave/leaveSlice";
import { FaCheck, FaTimes, FaSearch } from "react-icons/fa";

const ManagerDashboard = () => {
  const dispatch = useDispatch();
  const { leaves, loading, error } = useSelector((state) => state.leave);
  const currentUser = useSelector((state) => state.user.currentUser);

  const [filters, setFilters] = useState({
    employee: "",
    status: "",
  });
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [comment, setComment] = useState("");
  const [action, setAction] = useState("");

  useEffect(() => {
    if (currentUser) {
      dispatch(fetchLeaves());
    }
  }, [dispatch, currentUser]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAction = (leave, actionType) => {
    setSelectedLeave(leave);
    setAction(actionType);
    setComment("");
    document.body.style.overflow = "hidden"; // disable background scroll
  };

  const handleCloseModal = () => {
    setSelectedLeave(null);
    document.body.style.overflow = "auto"; // enable scroll again
  };

  const handleSubmitAction = () => {
    if (selectedLeave && action && comment) {
      dispatch(
        updateLeaveStatus({
          leaveId: selectedLeave.id,
          status: action,
          comment: comment,
        })
      );
      handleCloseModal();
      setAction("");
      setComment("");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredLeaves = leaves.filter((leave) => {
    const employeeMatch =
      !filters.employee ||
      leave.employeeName
        .toLowerCase()
        .includes(filters.employee.toLowerCase()) ||
      leave.employeeId.toLowerCase().includes(filters.employee.toLowerCase());
    const statusMatch = !filters.status || leave.status === filters.status;
    return employeeMatch && statusMatch;
  });

  return (
    <div className="p-4 sm:p-6">
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          {error}
        </div>
      )}

      <div className="bg-white shadow-md rounded-lg p-4 sm:p-5 mb-6">
        <h2 className="text-lg sm:text-xl font-bold mb-4">
          Manager Dashboard - All Leave Requests
        </h2>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <FaSearch className="absolute top-3 left-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or ID"
              value={filters.employee}
              onChange={(e) => handleFilterChange("employee", e.target.value)}
              className="pl-10 w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange("status", e.target.value)}
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 w-full sm:w-auto"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3 border-b">Employee</th>
                <th className="p-3 border-b">Leave Type</th>
                <th className="p-3 border-b">Start Date</th>
                <th className="p-3 border-b">End Date</th>
                <th className="p-3 border-b">Reason</th>
                <th className="p-3 border-b">Applied Date</th>
                <th className="p-3 border-b">Status</th>
                <th className="p-3 border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="text-center p-4">
                    Loading...
                  </td>
                </tr>
              ) : (
                filteredLeaves.map((leave) => (
                  <tr key={leave.id} className="hover:bg-gray-50">
                    <td className="p-3 border-b">
                      <p className="font-semibold">{leave.employeeName}</p>
                      <p className="text-gray-500 text-xs">
                        {leave.employeeId}
                      </p>
                    </td>
                    <td className="p-3 border-b">{leave.leaveType}</td>
                    <td className="p-3 border-b">{leave.startDate}</td>
                    <td className="p-3 border-b">{leave.endDate}</td>
                    <td className="p-3 border-b">{leave.reason}</td>
                    <td className="p-3 border-b">{leave.appliedDate}</td>
                    <td className="p-3 border-b">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${getStatusColor(
                          leave.status
                        )}`}
                      >
                        {leave.status}
                      </span>
                    </td>
                    <td className="p-3 border-b">
                      {leave.status === "pending" ? (
                        <div className="flex flex-col sm:flex-row gap-2">
                          <button
                            onClick={() => handleAction(leave, "approved")}
                            className="flex items-center gap-1 px-3 py-1 border border-green-500 text-green-600 rounded hover:bg-green-50"
                          >
                            <FaCheck /> Approve
                          </button>
                          <button
                            onClick={() => handleAction(leave, "rejected")}
                            className="flex items-center gap-1 px-3 py-1 border border-red-500 text-red-600 rounded hover:bg-red-50"
                          >
                            <FaTimes /> Reject
                          </button>
                        </div>
                      ) : (
                        <p className="text-gray-500 text-xs">
                          {leave.managerComment || "No comment"}
                        </p>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {selectedLeave && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-lg sm:max-w-md p-4 sm:p-6">
            <h3 className="text-lg font-bold mb-3">
              {action === "approved"
                ? "Approve Leave Request"
                : "Reject Leave Request"}
            </h3>
            <div className="text-sm mb-4 space-y-1">
              <p>
                <strong>Employee:</strong> {selectedLeave.employeeName}
              </p>
              <p>
                <strong>Leave Type:</strong> {selectedLeave.leaveType}
              </p>
              <p>
                <strong>Period:</strong> {selectedLeave.startDate} to{" "}
                {selectedLeave.endDate}
              </p>
              <p>
                <strong>Reason:</strong> {selectedLeave.reason}
              </p>
            </div>
            <textarea
              className="w-full border rounded-lg p-2 mb-4 focus:ring-2 focus:ring-blue-400"
              placeholder={
                action === "approved"
                  ? "Add approval comment (optional)"
                  : "Add rejection reason (required)"
              }
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
            />
            <div className="flex flex-col sm:flex-row justify-end gap-2">
              <button
                onClick={handleCloseModal}
                className="px-4 py-2 border rounded-lg hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitAction}
                disabled={
                  !comment || (action === "rejected" && comment.trim() === "")
                }
                className={`px-4 py-2 rounded-lg text-white ${
                  action === "approved"
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-red-600 hover:bg-red-700"
                } disabled:opacity-50`}
              >
                {action === "approved" ? "Approve" : "Reject"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagerDashboard;
