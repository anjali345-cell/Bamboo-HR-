
import React from 'react';
import { Building2, Users, MoreVertical, Plus, ChevronRight } from 'lucide-react';
import { useHR } from '../context/HRContext';

const DepartmentPage: React.FC = () => {
  const { departments, employees } = useHR();

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Departments</h1>
          <p className="text-slate-500 text-sm mt-1">Structure and organize your company into teams.</p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-emerald-100 transition-all">
          <Plus size={18} /> New Department
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept) => {
          const manager = employees.find(e => e.id === dept.managerId);
          return (
            <div key={dept.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Building2 size={24} />
                </div>
                <button className="text-slate-300 hover:text-slate-600"><MoreVertical size={20}/></button>
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-1">{dept.name}</h3>
              <div className="flex items-center gap-2 text-slate-500 text-sm mb-6">
                <Users size={16}/>
                <span>{dept.employeeCount} Employees</span>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Department Manager</p>
                  <div className="flex items-center gap-3">
                    <img src={`https://picsum.photos/seed/${dept.managerId}/32`} className="h-8 w-8 rounded-full" alt="" />
                    <div>
                      <p className="text-sm font-bold text-slate-900">{manager?.name || 'N/A'}</p>
                      <p className="text-[10px] text-slate-500 font-medium uppercase">{manager?.jobTitle || 'Unassigned'}</p>
                    </div>
                  </div>
                </div>

                <button className="w-full py-3 flex items-center justify-center gap-2 text-sm font-bold text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all">
                  View Full Team <ChevronRight size={16} />
                </button>
              </div>
            </div>
          );
        })}
        
        {/* Placeholder for adding new */}
        <button className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-emerald-300 hover:text-emerald-500 hover:bg-emerald-50 transition-all min-h-[300px]">
          <div className="p-4 bg-slate-50 rounded-full mb-4">
            <Plus size={32} />
          </div>
          <p className="font-bold">Create New Team</p>
          <p className="text-xs text-slate-400 mt-1 max-w-[150px] text-center">Add a new functional unit to your organization</p>
        </button>
      </div>
    </div>
  );
};

export default DepartmentPage;
