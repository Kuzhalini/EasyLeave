import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { createLeaveRequest, getLeaveBalance } from '../services/dataService';
import { leaveTypes } from '../data/mockData';
import { CalendarPlus, Send, AlertCircle, CheckCircle } from 'lucide-react';

const LeaveRequestForm = ({ onSuccess }) => {
  const { user } = useAuth();
  const balance = getLeaveBalance(user.id);
  
  const today = new Date().toISOString().split('T')[0];
  
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    leaveType: 'CASUAL',
    reason: ''
  });
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const calculateDays = () => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
      return days > 0 ? days : 0;
    }
    return 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    const days = calculateDays();
    
    if (days <= 0) {
      setError('End date must be after or equal to start date');
      return;
    }
    
    if (days > balance.remainingDays) {
      setError(`You only have ${balance.remainingDays} days remaining. Requested: ${days} days`);
      return;
    }
    
    if (!formData.reason.trim()) {
      setError('Please provide a reason for your leave');
      return;
    }
    
    setLoading(true);
    
    try {
      createLeaveRequest({
        empId: user.id,
        empName: user.empName,
        startDate: formData.startDate,
        endDate: formData.endDate,
        leaveType: formData.leaveType,
        reason: formData.reason
      });
      
      setSuccess('Leave request submitted successfully!');
      setFormData({
        startDate: '',
        endDate: '',
        leaveType: 'CASUAL',
        reason: ''
      });
      
      if (onSuccess) onSuccess();
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to submit leave request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const days = calculateDays();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 bg-gradient-to-r from-blue-500 to-indigo-600">
        <div className="flex items-center">
          <CalendarPlus className="text-white mr-3" size={24} />
          <h2 className="text-xl font-semibold text-white">Apply for Leave</h2>
        </div>
      </div>
      
      <div className="p-6">
        {/* Leave Balance Card */}
        <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">Your Leave Balance</p>
              <p className="text-2xl font-bold text-blue-600">{balance?.remainingDays || 0} days</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Used: {balance?.takenDays || 0} / {balance?.totalLeaves || 24}</p>
              <div className="w-32 h-2 bg-gray-200 rounded-full mt-2">
                <div 
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${((balance?.takenDays || 0) / (balance?.totalLeaves || 24)) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center text-red-700">
            <AlertCircle size={18} className="mr-2 flex-shrink-0" />
            <span className="text-sm">{error}</span>
          </div>
        )}
        
        {success && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center text-green-700">
            <CheckCircle size={18} className="mr-2 flex-shrink-0" />
            <span className="text-sm">{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                min={today}
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                min={formData.startDate || today}
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Leave Type
            </label>
            <select
              name="leaveType"
              value={formData.leaveType}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              {leaveTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Reason
            </label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              rows={4}
              required
              placeholder="Please provide a detailed reason for your leave request..."
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
            />
          </div>

          {days > 0 && (
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Total Days:</strong> {days} day{days > 1 ? 's' : ''}
                {days > balance?.remainingDays && (
                  <span className="text-red-600 ml-2">
                    (Exceeds available balance!)
                  </span>
                )}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || days > balance?.remainingDays}
            className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Send size={18} className="mr-2" />
                Submit Request
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeaveRequestForm;
