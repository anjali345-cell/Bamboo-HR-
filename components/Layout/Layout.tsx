
import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Clock, CalendarRange, 
  CreditCard, Building2, Settings, Menu, X, 
  Bell, LogOut, ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHR } from '../../context/HRContext';

const SidebarLink = ({ to, icon: Icon, label, collapsed }: any) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => `
      flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all
      ${isActive 
        ? 'bg-emerald-50 text-emerald-700 font-medium border-r-4 border-emerald-600' 
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}
      ${collapsed ? 'justify-center' : ''}
    `}
  >
    <Icon size={20} className="shrink-0" />
    {!collapsed && <span className="text-sm truncate">{label}</span>}
  </NavLink>
);

const Layout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const { user, logout } = useAuth();
  const { notifications, markNotificationRead } = useHR();
  const location = useLocation();

  const currentPath = location.pathname.substring(1) || 'Dashboard';
  const breadcrumbs = currentPath.split('/').map(p => p.charAt(0).toUpperCase() + p.slice(1));

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className={`
        hidden md:flex flex-col bg-white border-r border-slate-200 transition-all duration-300
        ${collapsed ? 'w-20' : 'w-64'}
      `}>
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <div className="bg-emerald-600 text-white p-1.5 rounded-lg mr-2">
            <Building2 size={20} />
          </div>
          {!collapsed && <span className="text-xl font-bold tracking-tight text-emerald-800">HRMS</span>}
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto scrollbar-hide">
          <SidebarLink to="/" icon={LayoutDashboard} label="Dashboard" collapsed={collapsed} />
          <SidebarLink to="/employees" icon={Users} label="Employees" collapsed={collapsed} />
          <SidebarLink to="/attendance" icon={Clock} label="Attendance" collapsed={collapsed} />
          <SidebarLink to="/leaves" icon={CalendarRange} label="Leaves" collapsed={collapsed} />
          <SidebarLink to="/payroll" icon={CreditCard} label="Payroll" collapsed={collapsed} />
          <SidebarLink to="/departments" icon={Building2} label="Departments" collapsed={collapsed} />
          <div className="pt-4 mt-4 border-t border-slate-100">
            <SidebarLink to="/settings" icon={Settings} label="Settings" collapsed={collapsed} />
          </div>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            {collapsed ? <ChevronRight size={20} /> : <span className="text-xs font-semibold uppercase tracking-wider">Collapse View</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
            <div className="hidden md:flex items-center gap-2 text-sm text-slate-500">
              <span className="hover:text-emerald-600 cursor-pointer">HRMS</span>
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={idx}>
                  <ChevronRight size={14} className="text-slate-300" />
                  <span className={idx === breadcrumbs.length - 1 ? 'font-medium text-slate-900' : 'hover:text-emerald-600 cursor-pointer'}>
                    {crumb}
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <div className="relative">
              <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2 hover:bg-slate-100 rounded-full text-slate-600 relative"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">
                    {unreadCount}
                  </span>
                )}
              </button>
              
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 z-50 overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="font-semibold text-sm">Notifications</h3>
                    <span className="text-xs text-emerald-600 font-medium cursor-pointer">Mark all read</span>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-slate-400 text-sm">No new notifications</div>
                    ) : (
                      notifications.map(n => (
                        <div 
                          key={n.id} 
                          onClick={() => markNotificationRead(n.id)}
                          className={`p-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer ${!n.isRead ? 'bg-blue-50/30' : ''}`}
                        >
                          <p className="text-sm font-medium text-slate-900">{n.title}</p>
                          <p className="text-xs text-slate-500 mt-1">{n.message}</p>
                          <p className="text-[10px] text-slate-400 mt-2 uppercase tracking-tight">
                            {new Date(n.timestamp).toLocaleDateString()} • {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>

            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-900 leading-none">{user?.name}</p>
                <p className="text-[11px] text-slate-500 uppercase font-medium mt-1">{user?.role}</p>
              </div>
              <div className="relative group">
                <img 
                  src={user?.avatar || 'https://picsum.photos/seed/user/100'} 
                  alt="avatar" 
                  className="h-10 w-10 rounded-full border border-slate-200 object-cover cursor-pointer"
                />
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-slate-200 hidden group-hover:block z-50 py-1">
                  <button onClick={logout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
          <Outlet />
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 md:hidden" onClick={() => setMobileMenuOpen(false)}>
          <aside className="w-72 h-full bg-white flex flex-col animate-slide-in-left" onClick={e => e.stopPropagation()}>
             <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100">
               <span className="text-xl font-bold text-emerald-800">HRMS</span>
               <button onClick={() => setMobileMenuOpen(false)}><X size={24} /></button>
             </div>
             <nav className="p-4 space-y-1">
                <SidebarLink to="/" icon={LayoutDashboard} label="Dashboard" />
                <SidebarLink to="/employees" icon={Users} label="Employees" />
                <SidebarLink to="/attendance" icon={Clock} label="Attendance" />
                <SidebarLink to="/leaves" icon={CalendarRange} label="Leaves" />
                <SidebarLink to="/payroll" icon={CreditCard} label="Payroll" />
                <SidebarLink to="/departments" icon={Building2} label="Departments" />
                <SidebarLink to="/settings" icon={Settings} label="Settings" />
             </nav>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Layout;
