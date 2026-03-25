import React from 'react';
import { format } from 'date-fns';
import { Calendar, Clock, User, FileText, CheckCircle, XCircle, Clock3 } from 'lucide-react';
import { getUserById } from '../services/dataService';

const LeaveHistory = ({ leaves, showEmployee = false }) => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'APPROVED':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle size={12} className="mr-1" />
            Approved
          </span>
        );
      case 'REJECTED':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <XCircle size={12} className="mr-1" />
            Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <Clock3 size={12} className="mr-1" />
            Pending
          </span>
        );
    }
  };

  const getLeaveTypeBadge = (type) => {
    const colors = {
      CASUAL: 'bg-blue-100 text-blue-800',
      SICK: 'bg-red-100 text-red-800',
      ANNUAL: 'bg-purple-100 text-purple-800',
      MATERNITY: 'bg-pink-100 text-pink-800',
      PATERNITY: 'bg-cyan-100 text-cyan-800',
      UNPAID: 'bg-gray-100 text-gray-800'
    };
    
    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${colors[type] || colors.CASUAL}`}>
        {type.charAt(0) + type.slice(1).toLowerCase()}
      </span>
    );
  };

  const calculateDays = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    return Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
  };

  const formatDateRange = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    
    if (start === end) {
      return format(startDate, 'MMM dd, yyyy');
    }
    
    if (startDate.getMonth() === endDate.getMonth() && startDate.getFullYear() === endDate.getFullYear()) {
      return `${format(startDate, 'MMM dd')} - ${format(endDate, 'dd, yyyy')}`;
    }
    
    return `${format(startDate, 'MMM dd')} - ${format(endDate, 'MMM dd, yyyy')}`;
  };

  if (leaves.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <Calendar className="mx-auto text-gray-400 mb-3" size={48} />
        <h3 className="text-lg font-medium text-gray-900">No leave requests</h3>
        <p className="text-gray-500 mt-1">No leave history to display</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {leaves.map((leave) => {
        const approver = leave.approvedBy ? getUserById(leave.approvedBy) : null;
        const days = calculateDays(leave.startDate, leave.endDate);
        
        return (
          <div
            key={leave.id}
            className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  {getStatusBadge(leave.status)}
                  {getLeaveTypeBadge(leave.leaveType)}
                  <span className="text-sm text-gray-500">
                    {days} day{days > 1 ? 's' : ''}
                  </span>
                </div>
                
                {showEmployee && (
                  <div className="flex items-center text-sm text-gray-700 mb-2">
                    <User size={14} className="mr-1.5 text-gray-400" />
                    <span className="font-medium">{leave.empName}</span>
                  </div>
                )}
                
                <div className="flex items-center text-sm text-gray-700 mb-2">
                  <Calendar size={14} className="mr-1.5 text-gray-400" />
                  <span>{formatDateRange(leave.startDate, leave.endDate)}</span>
                </div>
                
                <div className="flex items-start text-sm text-gray-600">
                  <FileText size={14} className="mr-1.5 mt-0.5 text-gray-400 flex-shrink-0" />
                  <span>{leave.reason}</span>
                </div>
              </div>
              
              <div className="text-right text-sm">
                <div className="flex items-center justify-end text-gray-500 mb-1">
                  <Clock size={14} className="mr-1" />
                  Applied: {format(new Date(leave.appliedDate), 'MMM dd, yyyy')}
                </div>
                
                {leave.status !== 'PENDING' && approver && (
                  <div className="text-gray-500">
                    {leave.status === 'APPROVED' ? 'Approved' : 'Rejected'} by:{' '}
                    <span className="text-gray-700 font-medium">{approver.empName}</span>
                    <br />
                    <span className="text-xs">
                      on {format(new Date(leave.approvedDate), 'MMM dd, yyyy')}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default LeaveHistory;
