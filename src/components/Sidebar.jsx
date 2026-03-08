import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  ClipboardList, 
  Calendar, 
  Building2, 
  FileText,
  UserCircle,
  ChevronRight
} from 'lucide-react';

const Sidebar = () => {
  const { role } = useAuth();

  const menuItems = {
    admin: [
      { path: '/admin', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Overview' },
      { path: '/admin/users', icon: <Users className="w-5 h-5" />, label: 'Users' },
      { path: '/admin/departments', icon: <Building2 className="w-5 h-5" />, label: 'Departments' },
    ],
    doctor: [
      { path: '/doctor', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Overview' },
      { path: '/doctor/patients', icon: <Users className="w-5 h-5" />, label: 'Patients' },
      { path: '/doctor/consultations', icon: <Stethoscope className="w-5 h-5" />, label: 'Consultations' },
      { path: '/doctor/prescriptions', icon: <ClipboardList className="w-5 h-5" />, label: 'Prescriptions' },
    ],
    patient: [
      { path: '/patient', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Overview' },
      { path: '/patient/appointments', icon: <Calendar className="w-5 h-5" />, label: 'Appointments' },
      { path: '/patient/records', icon: <FileText className="w-5 h-5" />, label: 'History' },
      { path: '/patient/profile', icon: <UserCircle className="w-5 h-5" />, label: 'Profile' },
    ],
  };

  const currentMenu = menuItems[role] || [];

  return (
    <aside className="w-72 bg-white/50 backdrop-blur-md border-r border-slate-100 h-[calc(100vh-80px)] sticky top-20 hidden lg:block overflow-y-auto">
      <div className="p-8">
        <div className="mb-10 px-5 py-4 bg-gradient-to-br from-blue-600 to-blue-400 rounded-3xl shadow-lg shadow-blue-100">
          <p className="text-[10px] font-black text-blue-100 uppercase tracking-[0.2em] mb-1">Access Level</p>
          <p className="text-xl font-black text-white capitalize">{role}</p>
        </div>
        
        <nav className="space-y-2">
          {currentMenu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) => `
                group flex items-center justify-between px-5 py-4 rounded-2xl transition-all font-bold text-sm
                ${isActive 
                  ? 'bg-white text-blue-600 shadow-xl shadow-blue-100/20 border border-blue-50' 
                  : 'text-slate-400 hover:text-slate-900 hover:bg-white'}
              `}
            >
              <div className="flex items-center space-x-4">
                <div className={`transition-transform duration-300 group-hover:scale-110`}>
                  {item.icon}
                </div>
                <span>{item.label}</span>
              </div>
              <ChevronRight className={`w-4 h-4 transition-all opacity-0 group-hover:opacity-100 group-hover:translate-x-1`} />
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
