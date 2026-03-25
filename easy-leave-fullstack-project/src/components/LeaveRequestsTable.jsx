import React from 'react';
import { format } from 'date-fns';
import { Check, X, User, Calendar, FileText } from 'lucide-react';
import { approveLeave, rejectLeave, getUserById } from '../services/dataService';

const LeaveRequestsTable = ({ requests, onUpdate, showActions = false, managerId }) => {
  const handleApprove = (leaveId) => {
    approveLeave(leaveId, managerId);
    onUpdate();
  };

  const handleReject = (leaveId) => {
    rejectLeave(leaveId, managerId);
    onUpdate();
  };

  const getStatusBadge = (status) => {
    const styles = {
      PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      APPROVED: 'bg-green-100 text-green-800 border-green-200',
      REJECTED: 'bg-red-100 text-red-800 border-red-200'
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
        {status}
      </span>
    );
  };

  const getLeaveTypeBadge = (type) => {
    const colors = {
      CASUAL: 'bg-blue-100 text-blue-700',
      SICK: 'bg-red-100 text-red-700',
      ANNUAL: 'bg-purple-100 text-purple-700',
      MATERNITY: 'bg-pink-100 text-pink-700',
      PATERNITY: 'bg-cyan-100 text-cyan-700',
      UNPAID: 'bg-gray-100 text-gray-700'
    };
    
    return (
      <span className={`px-2 py-0.5 rounded text-xs font-medium ${colors[type]}`}>
        {type}
      </span>
    );
  };

  const calculateDays = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    return Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
  };

  if (requests.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <Calendar className="mx-auto text-gray-400 mb-3" size={48} />
        <h3 className="text-lg font-medium text-gray-900">No requests found</h3>
        <p className="text-gray-500 mt-1">There are no leave requests to display</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Employee
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Leave Type
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Duration
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Applied On
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Reason
            </th>
            {showActions && (
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {requests.map((request) => {
            const days = calculateDays(request.startDate, request.endDate);
            
            return (
              <tr key={request.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                      {request.empName.charAt(0)}
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">{request.empName}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  {getLeaveTypeBadge(request.leaveType)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {format(new Date(request.startDate), 'MMM dd')} - {format(new Date(request.endDate), 'MMM dd, yyyy')}
                  </div>
                  <div className="text-xs text-gray-500">{days} day{days > 1 ? 's' : ''}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                  {format(new Date(request.appliedDate), 'MMM dd, yyyy')}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  {getStatusBadge(request.status)}
                </td>
                <td className="px-4 py-4 max-w-xs">
                  <p className="text-sm text-gray-600 truncate" title={request.reason}>
                    {request.reason}
                  </p>
                </td>
                {showActions && (
                  <td className="px-4 py-4 whitespace-nowrap text-center">
                    {request.status === 'PENDING' ? (
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => handleApprove(request.id)}
                          className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                          title="Approve"
                        >
                          <Check size={18} />
                        </button>
                        <button
                          onClick={() => handleReject(request.id)}
                          className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                          title="Reject"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">
                        {request.status === 'APPROVED' ? 'Approved' : 'Rejected'}
                      </span>
                    )}
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default LeaveRequestsTable;
