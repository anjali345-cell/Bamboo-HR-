
import React from 'react';
import { CreditCard, Download, FileText, TrendingUp, Info } from 'lucide-react';
import { useHR } from '../context/HRContext';

const PayrollPage: React.FC = () => {
  const { employees } = useHR();

  return (
    <div className="space-y-8">
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Payroll Management</h1>
          <p className="text-slate-500 text-sm mt-1">Review salaries and download monthly payslips.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all">
             Run Payroll (Oct)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Monthly Payout</p>
            <h3 className="text-3xl font-black text-slate-900">$128,450</h3>
            <div className="mt-4 flex items-center gap-2 text-emerald-600 bg-emerald-50 w-fit px-2 py-0.5 rounded-full text-xs font-bold">
               <TrendingUp size={14}/> +4.2% from last month
            </div>
         </div>
         <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tax Deductions (EST)</p>
            <h3 className="text-3xl font-black text-slate-900">$12,200</h3>
            <p className="mt-4 text-xs text-slate-400 font-medium italic">*Approximate based on current slabs</p>
         </div>
         <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 bg-blue-600 text-white shadow-xl shadow-blue-100">
            <div className="p-3 bg-white/20 rounded-xl">
               <Info size={24}/>
            </div>
            <div>
               <p className="font-bold">Next Pay Cycle</p>
               <p className="text-sm text-blue-100">November 1st, 2023</p>
            </div>
         </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
           <h3 className="font-bold text-slate-800">Salary Breakdown (Current Month)</h3>
           <div className="flex items-center bg-slate-50 p-1 rounded-lg">
             <button className="px-3 py-1.5 text-xs font-bold bg-white shadow-sm rounded-md text-slate-900">Monthly</button>
             <button className="px-3 py-1.5 text-xs font-bold text-slate-500">Yearly</button>
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
               <tr className="bg-slate-50 text-slate-500 uppercase tracking-widest text-[10px] font-bold">
                  <th className="px-6 py-4">Employee</th>
                  <th className="px-6 py-4">Designation</th>
                  <th className="px-6 py-4 text-right">Basic Salary</th>
                  <th className="px-6 py-4 text-right">Bonuses</th>
                  <th className="px-6 py-4 text-right">Net Payable</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-6 py-4 text-center">Action</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
               {employees.map(emp => (
                 <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                       <div className="flex items-center gap-3">
                          <img src={`https://picsum.photos/seed/${emp.id}/40`} className="h-8 w-8 rounded-full border border-slate-100" alt="" />
                          <span className="font-bold text-slate-900">{emp.name}</span>
                       </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{emp.jobTitle}</td>
                    <td className="px-6 py-4 text-right font-medium text-slate-700">${(emp.salary / 12).toFixed(2)}</td>
                    <td className="px-6 py-4 text-right font-medium text-emerald-600">+$250.00</td>
                    <td className="px-6 py-4 text-right font-bold text-slate-900">${((emp.salary / 12) + 250).toFixed(2)}</td>
                    <td className="px-6 py-4 text-center">
                       <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase">Paid</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                       <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Download size={18} />
                       </button>
                    </td>
                 </tr>
               ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PayrollPage;
