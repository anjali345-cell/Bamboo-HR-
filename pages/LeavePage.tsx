
import React, { useState } from 'react';
import { CalendarRange, Plus, Check, X, History, Info, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useHR } from '../context/HRContext';
import { LeaveType, LeaveRequest } from '../types';

const LeavePage: React.FC = () => {
  const { user } = useAuth();
  const { leaves, requestLeave, updateLeaveStatus } = useHR();
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [newRequest, setNewRequest] = useState<Partial<LeaveRequest>>({
    type: 'Casual', startDate: '', endDate: '', reason: '', employeeId: user?.id
  });

  const isAdmin = user?.role === 'Admin' || user?.role === 'HR';
  const myLeaves = leaves.filter(l => l.employeeId === user?.id);
  const pendingLeaves = leaves.filter(l => l.status === 'Pending');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    requestLeave(newRequest);
    setShowApplyModal(false);
    setNewRequest({ type: 'Casual', startDate: '', endDate: '', reason: '', employeeId: user?.id });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Leave Management</h1>
          <p className="text-slate-500 text-sm mt-1">Request time off and track your balances.</p>
        </div>
        <button 
          onClick={() => setShowApplyModal(true)}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-emerald-100 transition-all"
        >
          <Plus size={18} /> Apply for Leave
        </button>
      </div>

      {/* Leave Balances */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: 'Casual Leave', value: 8, total: 12, color: 'emerald' },
          { label: 'Sick Leave', value: 4, total: 6, color: 'amber' },
          { label: 'Paid Leave', value: 10, total: 15, color: 'blue' },
          { label: 'Unpaid Leave', value: 2, total: '--', color: 'slate' },
        ].map((bal, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-16 h-16 -mr-4 -mt-4 bg-${bal.color}-500 opacity-5 rounded-full group-hover:scale-150 transition-transform`}></div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{bal.label}</p>
            <div className="flex items-end gap-1">
              <span className={`text-2xl font-black text-${bal.color}-600`}>{bal.value}</span>
              <span className="text-sm text-slate-300 font-bold mb-1">/ {bal.total}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Leave List */}
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
             <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <History className="text-slate-400" size={20} />
                   <h3 className="font-bold text-slate-800">Your Leave History</h3>
                </div>
                <button className="text-xs font-bold text-emerald-600 hover:underline">Download Report</button>
             </div>
             <div className="divide-y divide-slate-100">
                {myLeaves.length === 0 ? (
                  <div className="p-12 text-center text-slate-400 text-sm">No leave requests found.</div>
                ) : (
                  myLeaves.map(leave => (
                    <div key={leave.id} className="p-5 flex items-center justify-between hover:bg-slate-50 transition-colors">
                       <div className="flex items-start gap-4">
                          <div className={`p-2.5 rounded-xl ${leave.type === 'Sick' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
                             <CalendarRange size={20} />
                          </div>
                          <div>
                             <p className="font-bold text-slate-900">{leave.type} Leave</p>
                             <p className="text-xs text-slate-500 mt-0.5">{leave.startDate} to {leave.endDate}</p>
                             <p className="text-xs text-slate-400 mt-2 italic">"{leave.reason}"</p>
                          </div>
                       </div>
                       <div className="flex flex-col items-end gap-2">
                          <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                            leave.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                            leave.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {leave.status}
                          </span>
                          <span className="text-[10px] text-slate-300 font-medium">Applied on {new Date(leave.requestedAt).toLocaleDateString()}</span>
                       </div>
                    </div>
                  ))
                )}
             </div>
           </div>
        </div>

        {/* Approvals for HR/Admin */}
        <div className="space-y-6">
          {isAdmin && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                 <h3 className="font-bold text-slate-800 flex items-center gap-2">
                   <Info size={18} className="text-emerald-600" /> Pending Approvals
                 </h3>
              </div>
              <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto">
                 {pendingLeaves.length === 0 ? (
                   <div className="p-8 text-center text-slate-400 text-sm italic">Clean slate! No pending requests.</div>
                 ) : (
                   pendingLeaves.map(leave => (
                     <div key={leave.id} className="p-4 space-y-3">
                        <div className="flex items-center gap-3">
                           <img src={`https://picsum.photos/seed/${leave.employeeId}/40`} className="h-8 w-8 rounded-full" alt="" />
                           <div>
                              <p className="text-sm font-bold text-slate-900">User ID: {leave.employeeId}</p>
                              <p className="text-[10px] text-slate-500 font-medium uppercase">{leave.type} • {leave.startDate}</p>
                           </div>
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-2 bg-slate-50 p-2 rounded-lg border border-slate-100">{leave.reason}</p>
                        <div className="flex gap-2">
                           <button 
                             onClick={() => updateLeaveStatus(leave.id, 'Approved')}
                             className="flex-1 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 hover:bg-emerald-700"
                           >
                              <Check size={14} /> Approve
                           </button>
                           <button 
                             onClick={() => updateLeaveStatus(leave.id, 'Rejected')}
                             className="flex-1 py-2 border border-slate-200 text-slate-600 rounded-lg text-xs font-bold flex items-center justify-center gap-1 hover:bg-slate-50"
                           >
                              <X size={14} /> Reject
                           </button>
                        </div>
                     </div>
                   ))
                 )}
              </div>
            </div>
          )}

          <div className="bg-emerald-600 p-6 rounded-2xl text-white shadow-xl shadow-emerald-100 flex flex-col items-center text-center">
             <CalendarRange size={40} className="mb-4 opacity-50" />
             <h4 className="font-bold text-lg mb-2">Holiday Calendar</h4>
             <p className="text-xs text-emerald-100 mb-6">Stay ahead of upcoming public holidays and company events.</p>
             <button className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl text-sm transition-colors border border-emerald-400">View Calendar</button>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden animate-in zoom-in slide-in-from-top-4 duration-300">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-emerald-50/30">
                 <div>
                   <h2 className="text-xl font-bold text-slate-900">Request Time Off</h2>
                   <p className="text-xs text-slate-500 font-medium">Please fill the details below.</p>
                 </div>
                 <button onClick={() => setShowApplyModal(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Leave Type</label>
                    <div className="grid grid-cols-2 gap-3">
                       {['Casual', 'Sick', 'Paid', 'Unpaid'].map((t) => (
                         <button 
                          key={t}
                          type="button"
                          onClick={() => setNewRequest({...newRequest, type: t as LeaveType})}
                          className={`py-2 px-4 rounded-xl text-sm font-bold border-2 transition-all ${
                            newRequest.type === t ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'
                          }`}
                         >
                            {t}
                         </button>
                       ))}
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Start Date</label>
                       <input 
                        type="date" required
                        value={newRequest.startDate}
                        onChange={(e) => setNewRequest({...newRequest, startDate: e.target.value})}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none" 
                       />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">End Date</label>
                       <input 
                        type="date" required
                        value={newRequest.endDate}
                        onChange={(e) => setNewRequest({...newRequest, endDate: e.target.value})}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none" 
                       />
                    </div>
                 </div>
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Reason for Absence</label>
                    <textarea 
                      required rows={3}
                      value={newRequest.reason}
                      placeholder="Explain briefly why you need leave..."
                      onChange={(e) => setNewRequest({...newRequest, reason: e.target.value})}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none resize-none" 
                    />
                 </div>
                 <div className="flex gap-3 pt-4">
                    <button type="button" onClick={() => setShowApplyModal(false)} className="flex-1 px-4 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-50">Discard</button>
                    <button type="submit" className="flex-1 px-4 py-3 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 shadow-xl shadow-emerald-200 flex items-center justify-center gap-2">
                       <Send size={16} /> Submit Request
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default LeavePage;
