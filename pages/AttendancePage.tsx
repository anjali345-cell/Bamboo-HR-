
import React, { useState, useEffect } from 'react';
import { Clock, Play, Square, Calendar, MapPin, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useHR } from '../context/HRContext';

const AttendancePage: React.FC = () => {
  const { user } = useAuth();
  const { attendance, punchIn, punchOut } = useHR();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const userTodayAttendance = attendance.find(a => a.employeeId === user?.id && a.date === today);
  const isPunchedIn = !!userTodayAttendance && !userTodayAttendance.punchOut;

  const handlePunch = () => {
    if (isPunchedIn) {
      punchOut(user!.id);
    } else {
      punchIn(user!.id);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Punch In/Out Card */}
        <div className="lg:col-span-1 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mb-6">
            <Clock size={32} />
          </div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </h2>
          <p className="text-slate-500 font-medium mt-2">
            {currentTime.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          
          <div className="w-full mt-8 p-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
             <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">Working From:</span>
                <span className="font-bold text-slate-800 flex items-center gap-1"><MapPin size={14} /> Head Office</span>
             </div>
             {userTodayAttendance && (
               <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Punched In:</span>
                  <span className="font-bold text-emerald-600">{userTodayAttendance.punchIn}</span>
               </div>
             )}
          </div>

          <button 
            onClick={handlePunch}
            className={`
              w-full mt-6 py-4 rounded-xl flex items-center justify-center gap-3 text-lg font-bold transition-all shadow-xl
              ${isPunchedIn 
                ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-200' 
                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200'}
            `}
          >
            {isPunchedIn ? <Square size={20} /> : <Play size={20} />}
            {isPunchedIn ? 'Punch Out' : 'Punch In Now'}
          </button>
        </div>

        {/* History / Records */}
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-bold text-slate-800">Recent Attendance Logs</h3>
                <div className="flex items-center gap-2">
                   <button className="p-1.5 hover:bg-slate-50 border border-slate-200 rounded-lg"><ChevronLeft size={16}/></button>
                   <span className="text-xs font-bold text-slate-500 px-2 uppercase tracking-widest">Oct 2023</span>
                   <button className="p-1.5 hover:bg-slate-50 border border-slate-200 rounded-lg"><ChevronRight size={16}/></button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-slate-50/50 text-slate-500 uppercase tracking-widest text-[10px] font-bold">
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Check In</th>
                      <th className="px-6 py-4">Check Out</th>
                      <th className="px-6 py-4">Working Hours</th>
                      <th className="px-6 py-4 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {attendance.filter(a => a.employeeId === user?.id).length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-slate-400">No attendance records found for this period.</td>
                      </tr>
                    ) : (
                      attendance.filter(a => a.employeeId === user?.id).map(record => (
                        <tr key={record.id} className="hover:bg-slate-50/50">
                          <td className="px-6 py-4 font-medium text-slate-900">{record.date}</td>
                          <td className="px-6 py-4 text-emerald-600 font-medium">{record.punchIn}</td>
                          <td className="px-6 py-4 text-slate-600">{record.punchOut || '--:--'}</td>
                          <td className="px-6 py-4 text-slate-600">{record.totalHours} hrs</td>
                          <td className="px-6 py-4 text-center">
                            <span className="inline-flex px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase">
                              {record.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                 <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                    <Calendar size={24}/>
                 </div>
                 <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total Working Days</p>
                    <p className="text-2xl font-bold text-slate-900">22 / <span className="text-slate-300">26</span></p>
                 </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                 <div className="bg-purple-50 p-3 rounded-xl text-purple-600">
                    <User size={24}/>
                 </div>
                 <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Late Markings</p>
                    <p className="text-2xl font-bold text-slate-900">01 <span className="text-xs font-normal text-slate-400">This Month</span></p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AttendancePage;
