import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { INITIAL_USERS, INITIAL_DEPARTMENTS } from '../data/mockData';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { Plus, Users, Building2, TrendingUp, Mail, User, Shield, Briefcase } from 'lucide-react';

const AdminDashboard = () => {
  const [users, setUsers] = useLocalStorage('healthcare_users', INITIAL_USERS);
  const [departments, setDepartments] = useLocalStorage('healthcare_departments', INITIAL_DEPARTMENTS);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'patient', department: 'General' });
  const [newDept, setNewDept] = useState({ name: '', head: '' });
  const [editingId, setEditingId] = useState(null);

  const StatCard = ({ icon, label, value, color }) => (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-2xl ${color} bg-opacity-10 text-opacity-100`}>
          {icon}
        </div>
        <TrendingUp className="w-4 h-4 text-green-500" />
      </div>
      <p className="text-slate-500 text-sm font-medium">{label}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
    </div>
  );

  const handleAddUser = (e) => {
    e.preventDefault();
    if (editingId) {
      setUsers(users.map(u => u.id === editingId ? { ...u, ...newUser } : u));
    } else {
      setUsers([...users, { id: Date.now(), ...newUser }]);
    }
    setIsUserModalOpen(false);
    setNewUser({ name: '', email: '', role: 'patient', department: 'General' });
    setEditingId(null);
  };

  const handleEditUser = (user) => {
    setNewUser(user);
    setEditingId(user.id);
    setIsUserModalOpen(true);
  };

  const handleAddDept = (e) => {
    e.preventDefault();
    if (editingId) {
      setDepartments(departments.map(d => d.id === editingId ? { ...d, ...newDept } : d));
    } else {
      setDepartments([...departments, { id: Date.now(), ...newDept, staff: 1 }]);
    }
    setIsDeptModalOpen(false);
    setNewDept({ name: '', head: '' });
    setEditingId(null);
  };

  const handleEditDept = (dept) => {
    setNewDept(dept);
    setEditingId(dept.id);
    setIsDeptModalOpen(true);
  };

  const UserManagement = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">User Accounts</h2>
        <button 
          onClick={() => {
            setNewUser({ name: '', email: '', role: 'patient', department: 'General' });
            setEditingId(null);
            setIsUserModalOpen(true);
          }}
          className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add User
        </button>
      </div>
      <Table 
        headers={['Name', 'Email', 'Role', 'Department']}
        data={users}
        onEdit={handleEditUser}
        onDelete={(id) => setUsers(users.filter(u => u.id !== id))}
        renderRow={(user) => (
          <>
            <td className="px-6 py-4 font-bold text-slate-900">{user.name}</td>
            <td className="px-6 py-4 text-slate-500">{user.email}</td>
            <td className="px-6 py-4">
              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                user.role === 'admin' ? 'bg-purple-50 text-purple-700 border-purple-100' :
                user.role === 'doctor' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-green-50 text-green-700 border-green-100'
              }`}>
                {user.role}
              </span>
            </td>
            <td className="px-6 py-4 text-slate-500 font-medium">{user.department}</td>
          </>
        )}
      />
    </div>
  );

  const DeptManagement = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Hospital Departments</h2>
        <button 
          onClick={() => {
            setNewDept({ name: '', head: '' });
            setEditingId(null);
            setIsDeptModalOpen(true);
          }}
          className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Department
        </button>
      </div>
      <Table 
        headers={['Department Name', 'Head of Dept', 'Staff Count']}
        data={departments}
        onEdit={handleEditDept}
        onDelete={(id) => setDepartments(departments.filter(d => d.id !== id))}
        renderRow={(dept) => (
          <>
            <td className="px-6 py-4 font-bold text-slate-900">{dept.name}</td>
            <td className="px-6 py-4 text-slate-500">{dept.head}</td>
            <td className="px-6 py-4 text-slate-500">{dept.staff} Members</td>
          </>
        )}
      />
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-4xl font-black text-slate-900 mb-2">Admin Dashboard</h1>
        <p className="text-slate-500 font-medium">System-wide management and oversight</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
          icon={<Users className="w-6 h-6" />} 
          label="Total Users" 
          value={users.length} 
          color="bg-blue-500 text-blue-500" 
        />
        <StatCard 
          icon={<Building2 className="w-6 h-6" />} 
          label="Departments" 
          value={departments.length} 
          color="bg-purple-500 text-purple-500" 
        />
        <StatCard 
          icon={<Shield className="w-6 h-6" />} 
          label="Active Admins" 
          value={users.filter(u => u.role === 'admin').length} 
          color="bg-green-500 text-green-500" 
        />
      </div>

      <div className="flex space-x-8 border-b border-slate-100">
        <Link to="/admin" className={`pb-4 text-sm font-bold transition-all relative ${window.location.pathname === '/admin' ? 'text-blue-600' : 'text-slate-400'}`}>
          Users
          {window.location.pathname === '/admin' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full"></div>}
        </Link>
        <Link to="/admin/departments" className={`pb-4 text-sm font-bold transition-all relative ${window.location.pathname.includes('departments') ? 'text-blue-600' : 'text-slate-400'}`}>
          Departments
          {window.location.pathname.includes('departments') && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full"></div>}
        </Link>
      </div>

      {/* Modals */}
      <Modal isOpen={isUserModalOpen} onClose={() => { setIsUserModalOpen(false); setEditingId(null); }} title={editingId ? "Edit User Account" : "Create New User Account"}>
        <form onSubmit={handleAddUser} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest block ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
              <input type="text" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-medium" placeholder="Jane Doe" value={newUser.name} onChange={(e) => setNewUser({...newUser, name: e.target.value})} required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest block ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
              <input type="email" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-medium" placeholder="jane@healthcare.com" value={newUser.email} onChange={(e) => setNewUser({...newUser, email: e.target.value})} required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest block ml-1">Role</label>
              <select className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-black appearance-none" value={newUser.role} onChange={(e) => setNewUser({...newUser, role: e.target.value})}>
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest block ml-1">Department</label>
              <select className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-black appearance-none" value={newUser.department} onChange={(e) => setNewUser({...newUser, department: e.target.value})}>
                <option value="General">General</option>
                <option value="Administration">Administration</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Pediatrics">Pediatrics</option>
              </select>
            </div>
          </div>
          <button type="submit" className="w-full btn-primary !py-5 mt-4">{editingId ? "Update Account" : "Create Account"}</button>
        </form>
      </Modal>

      <Modal isOpen={isDeptModalOpen} onClose={() => { setIsDeptModalOpen(false); setEditingId(null); }} title={editingId ? "Edit Department" : "Register New Department"}>
        <form onSubmit={handleAddDept} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest block ml-1">Department Name</label>
            <div className="relative">
              <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
              <input type="text" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-medium" placeholder="Emergency Room" value={newDept.name} onChange={(e) => setNewDept({...newDept, name: e.target.value})} required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest block ml-1">Head of Dept</label>
            <div className="relative">
              <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
              <input type="text" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-medium" placeholder="Dr. Sarah Smith" value={newDept.head} onChange={(e) => setNewDept({...newDept, head: e.target.value})} required />
            </div>
          </div>
          <button type="submit" className="w-full btn-primary !py-5 mt-4">{editingId ? "Update Department" : "Add Department"}</button>
        </form>
      </Modal>

      <Routes>
        <Route path="/" element={<UserManagement />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/departments" element={<DeptManagement />} />
      </Routes>
    </div>
  );
};

export default AdminDashboard;
