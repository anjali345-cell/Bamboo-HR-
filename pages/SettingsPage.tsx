
import React, { useState } from 'react';
import { User, Bell, Shield, Palette, Globe, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SettingsPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Account Settings</h1>
        <p className="text-slate-500 text-sm mt-1">Configure your personal preferences and system settings.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        {/* Sidebar Nav */}
        <div className="w-full md:w-64 border-r border-slate-100 p-4 space-y-1 bg-slate-50/50">
           {[
             { id: 'profile', icon: User, label: 'Profile Information' },
             { id: 'notifs', icon: Bell, label: 'Notifications' },
             { id: 'security', icon: Shield, label: 'Security & Privacy' },
             { id: 'theme', icon: Palette, label: 'Display & Theme' },
             { id: 'general', icon: Globe, label: 'Regional & Language' },
           ].map((tab) => (
             <button
               key={tab.id}
               onClick={() => setActiveTab(tab.id)}
               className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                 activeTab === tab.id ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' : 'text-slate-600 hover:bg-slate-100'
               }`}
             >
               <tab.icon size={18} />
               {tab.label}
             </button>
           ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 p-8">
           {activeTab === 'profile' && (
             <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                <div className="flex items-center gap-6">
                   <div className="relative group">
                      <img src={user?.avatar} className="h-24 w-24 rounded-full border-4 border-slate-50 shadow-sm" alt=""/>
                      <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity">
                         <span className="text-white text-[10px] font-bold uppercase">Change</span>
                      </div>
                   </div>
                   <div>
                      <h3 className="text-xl font-bold text-slate-900">{user?.name}</h3>
                      <p className="text-sm text-slate-500">{user?.email}</p>
                      <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">{user?.role}</span>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Display Name</label>
                      <input type="text" defaultValue={user?.name} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
                   </div>
                   <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Work Email</label>
                      <input type="email" defaultValue={user?.email} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
                   </div>
                   <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone Number</label>
                      <input type="text" defaultValue="+1 (555) 000-0000" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
                   </div>
                   <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Timezone</label>
                      <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none">
                         <option>Pacific Time (PT)</option>
                         <option>Eastern Time (ET)</option>
                         <option>Greenwich Mean Time (GMT)</option>
                      </select>
                   </div>
                </div>

                <div className="pt-8 border-t border-slate-100 flex justify-end">
                   <button className="flex items-center gap-2 bg-emerald-600 text-white px-8 py-3 rounded-xl text-sm font-bold hover:bg-emerald-700 shadow-xl shadow-emerald-100 transition-all">
                      <Save size={18}/> Save Profile
                   </button>
                </div>
             </div>
           )}

           {activeTab === 'notifs' && (
             <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <h3 className="text-lg font-bold text-slate-800 mb-4">Notification Preferences</h3>
                <div className="space-y-4">
                   {[
                     { label: 'Email Notifications', desc: 'Receive updates about leave approvals and payroll via email.' },
                     { label: 'Push Notifications', desc: 'Real-time alerts for system announcements and reminders.' },
                     { label: 'Weekly Reports', desc: 'Summary of team performance and attendance every Friday.' },
                   ].map((item, i) => (
                     <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="max-w-[80%]">
                           <p className="text-sm font-bold text-slate-900">{item.label}</p>
                           <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                        </div>
                        <div className="w-12 h-6 bg-emerald-600 rounded-full relative cursor-pointer">
                           <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
           )}
           
           {activeTab !== 'profile' && activeTab !== 'notifs' && (
             <div className="h-full flex flex-col items-center justify-center text-center p-12 space-y-4">
                <div className="p-4 bg-slate-50 rounded-full text-slate-400">
                  <Palette size={48} />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Section Under Development</h3>
                <p className="text-sm text-slate-500 max-w-xs">We're working hard to bring this feature to your HRMS dashboard. Stay tuned!</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
