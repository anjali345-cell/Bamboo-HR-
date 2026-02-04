
import React from 'react';
import { Users, UserPlus, CalendarClock, Briefcase, TrendingUp, Search, CreditCard } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { useHR } from '../context/HRContext';
import { useAuth } from '../context/AuthContext';

const StatCard = ({ title, value, subtext, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-2.5 rounded-lg ${color}`}>
        <Icon className="text-white" size={24} />
      </div>
      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</span>
    </div>
    <div className="flex items-end justify-between">
      <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
      <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{subtext}</span>
    </div>
  </div>
);

const DashboardPage: React.FC = () => {
  const { employees, leaves, attendance, departments } = useHR();
  const { user } = useAuth();

  const totalEmployees = employees.length;
  const activeLeaves = leaves.filter(l => l.status === 'Approved').length;
  const pendingLeaves = leaves.filter(l => l.status === 'Pending').length;
  const presentToday = attendance.filter(a => a.date === new Date().toISOString().split('T')[0]).length;

  const deptData = departments.map(d => ({
    name: d.name,
    count: d.employeeCount
  }));

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Good Morning, {user?.name.split(' ')[0]}!</h1>
          <p className="text-slate-500 text-sm mt-1">Here's what's happening in the organization today.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search anything..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none w-full md:w-64"
            />
          </div>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-emerald-200">
            Quick Action
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Employees" value={totalEmployees} subtext="+2 this month" icon={Users} color="bg-emerald-500" />
        <StatCard title="Present Today" value={presentToday} subtext="92% rate" icon={CalendarClock} color="bg-blue-500" />
        <StatCard title="On Leave" value={activeLeaves} subtext={`${pendingLeaves} pending`} icon={Briefcase} color="bg-amber-500" />
        <StatCard title="Hiring Requests" value="5" subtext="3 priority" icon={UserPlus} color="bg-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-800">Employee Growth by Department</h3>
            <button className="text-sm text-emerald-600 font-medium hover:underline">View Full Report</button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40}>
                   {deptData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Leave Requests Overview</h3>
          <div className="h-[250px] w-full flex items-center justify-center relative">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Approved', value: activeLeaves },
                      { name: 'Pending', value: pendingLeaves },
                      { name: 'Rejected', value: 2 }
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    <Cell fill="#10b981" />
                    <Cell fill="#f59e0b" />
                    <Cell fill="#ef4444" />
                  </Pie>
                  <Tooltip />
                </PieChart>
             </ResponsiveContainer>
             <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold">{activeLeaves + pendingLeaves + 2}</span>
                <span className="text-xs text-slate-500">Total</span>
             </div>
          </div>
          <div className="space-y-3 mt-4">
             <div className="flex items-center justify-between text-sm">
               <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                 <span className="text-slate-600">Approved</span>
               </div>
               <span className="font-semibold">{activeLeaves}</span>
             </div>
             <div className="flex items-center justify-between text-sm">
               <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                 <span className="text-slate-600">Pending</span>
               </div>
               <span className="font-semibold">{pendingLeaves}</span>
             </div>
             <div className="flex items-center justify-between text-sm">
               <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-500"></div>
                 <span className="text-slate-600">Rejected</span>
               </div>
               <span className="font-semibold">2</span>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
             <h3 className="font-bold text-slate-800">Recent Activity</h3>
             <button className="text-xs text-emerald-600 font-bold uppercase tracking-widest hover:text-emerald-700">See All</button>
          </div>
          <div className="divide-y divide-slate-100">
             {employees.slice(0, 4).map((emp, i) => (
               <div key={emp.id} className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                  <img src={`https://picsum.photos/seed/${emp.id}/40`} className="h-10 w-10 rounded-full" alt="" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-900">{emp.name}</p>
                    <p className="text-xs text-slate-500">{i % 2 === 0 ? 'Punched in for the day' : 'Submitted a sick leave request'}</p>
                  </div>
                  <span className="text-xs text-slate-400">2h ago</span>
               </div>
             ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
           <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-800">Quick Tools</h3>
           </div>
           <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col items-center gap-2 p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 transition-all text-slate-600 hover:text-emerald-700">
                 <UserPlus size={24} />
                 <span className="text-xs font-semibold">Add Employee</span>
              </button>
              <button className="flex flex-col items-center gap-2 p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 transition-all text-slate-600 hover:text-emerald-700">
                 <CalendarClock size={24} />
                 <span className="text-xs font-semibold">Apply Leave</span>
              </button>
              <button className="flex flex-col items-center gap-2 p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 transition-all text-slate-600 hover:text-emerald-700">
                 {/* Added CreditCard icon to imports to fix the error on line 184 */}
                 <CreditCard size={24} />
                 <span className="text-xs font-semibold">Generate Payroll</span>
              </button>
              <button className="flex flex-col items-center gap-2 p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 transition-all text-slate-600 hover:text-emerald-700">
                 <TrendingUp size={24} />
                 <span className="text-xs font-semibold">Reports</span>
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
