import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLeaves } from "../features/leave/leaveSlice";

const LeaveHistory = () => {
  const dispatch = useDispatch();
  const { userLeaves, loading } = useSelector((state) => state.leave);
  const currentUser = useSelector((state) => state.user.currentUser);

  useEffect(() => {
    if (currentUser) {
      dispatch(fetchLeaves());
    }
  }, [dispatch, currentUser]);

  const getStatusClasses = (status) => {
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">My Leave History</h2>

      {userLeaves.length === 0 ? (
        <p className="text-gray-500 text-center py-6">
          No leave requests found. Apply for your first leave request above.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border border-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 border">Leave Type</th>
                <th className="px-4 py-2 border">Start Date</th>
                <th className="px-4 py-2 border">End Date</th>
                <th className="px-4 py-2 border">Reason</th>
                <th className="px-4 py-2 border">Applied Date</th>
                <th className="px-4 py-2 border">Status</th>
                <th className="px-4 py-2 border">Manager Comment</th>
              </tr>
            </thead>
            <tbody>
              {userLeaves.map((leave) => (
                <tr key={leave.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border">{leave.leaveType}</td>
                  <td className="px-4 py-2 border">{formatDate(leave.startDate)}</td>
                  <td className="px-4 py-2 border">{formatDate(leave.endDate)}</td>
                  <td className="px-4 py-2 border">{leave.reason}</td>
                  <td className="px-4 py-2 border">{formatDate(leave.appliedDate)}</td>
                  <td className="px-4 py-2 border">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusClasses(
                        leave.status
                      )}`}
                    >
                      {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-2 border">{leave.managerComment || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default LeaveHistory;
