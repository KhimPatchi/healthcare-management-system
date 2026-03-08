import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { INITIAL_PATIENTS } from '../data/mockData';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { Plus, Users, Stethoscope, ClipboardList, Search, User, Heart, Activity } from 'lucide-react';

const DoctorDashboard = () => {
  const [patients, setPatients] = useLocalStorage('healthcare_patients', INITIAL_PATIENTS);
  const [consultations, setConsultations] = useLocalStorage('healthcare_consultations', []);
  const [prescriptions, setPrescriptions] = useLocalStorage('healthcare_prescriptions', []);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPatient, setNewPatient] = useState({ name: '', age: '', gender: 'Male', status: 'Healthy' });
  const [editingId, setEditingId] = useState(null);

  const filteredPatients = patients.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const StatCard = ({ icon, label, value, color }) => (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center space-x-4">
      <div className={`p-4 rounded-2xl ${color} bg-opacity-10 text-opacity-100`}>
        {icon}
      </div>
      <div>
        <p className="text-slate-500 text-sm font-medium">{label}</p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      </div>
    </div>
  );

  const handleAddPatient = (e) => {
    e.preventDefault();
    if (editingId) {
      setPatients(patients.map(p => p.id === editingId ? { ...p, ...newPatient } : p));
    } else {
      setPatients([...patients, { id: Date.now(), ...newPatient }]);
    }
    setIsModalOpen(false);
    setNewPatient({ name: '', age: '', gender: 'Male', status: 'Healthy' });
    setEditingId(null);
  };

  const handleEditPatient = (patient) => {
    setNewPatient(patient);
    setEditingId(patient.id);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-4xl font-black text-slate-900 mb-2">Doctor's Portal</h1>
        <p className="text-slate-500 font-medium">Manage patient care and medical records</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<Users className="w-6 h-6" />} label="My Patients" value={patients.length} color="bg-blue-500 text-blue-500" />
        <StatCard icon={<Stethoscope className="w-6 h-6" />} label="Consultations" value={consultations.length} color="bg-green-500 text-green-500" />
        <StatCard icon={<ClipboardList className="w-6 h-6" />} label="Prescriptions" value={prescriptions.length} color="bg-orange-500 text-orange-500" />
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h2 className="text-2xl font-black flex items-center">
            <Users className="w-6 h-6 mr-3 text-blue-600" />
            Patient Records
          </h2>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
            <input 
              type="text" 
              placeholder="Search patients by name..."
              className="pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500/10 outline-none text-sm w-full md:w-80 transition-all font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <Table 
          headers={['Patient Name', 'Age', 'Gender', 'Medical Status']}
          data={filteredPatients}
          onEdit={handleEditPatient}
          onDelete={(id) => setPatients(patients.filter(p => p.id !== id))}
          renderRow={(p) => (
            <>
              <td className="px-6 py-4 font-bold text-slate-900">{p.name}</td>
              <td className="px-6 py-4 text-slate-500 font-medium">{p.age} years</td>
              <td className="px-6 py-4 text-slate-500 font-medium">{p.gender}</td>
              <td className="px-6 py-4">
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                  p.status === 'Healthy' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-orange-50 text-orange-700 border-orange-100'
                }`}>
                  {p.status}
                </span>
              </td>
            </>
          )}
        />
        
        <button 
          onClick={() => {
            setNewPatient({ name: '', age: '', gender: 'Male', status: 'Healthy' });
            setEditingId(null);
            setIsModalOpen(true);
          }}
          className="w-full py-6 border-2 border-dashed border-slate-100 rounded-3xl text-slate-400 font-bold hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all flex items-center justify-center group"
        >
          <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center mr-4 group-hover:bg-blue-100 group-hover:text-blue-600 transition-all">
            <Plus className="w-6 h-6" />
          </div>
          Register New Patient Record
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setEditingId(null); }} title={editingId ? "Edit Patient Record" : "New Patient Registration"}>
        <form onSubmit={handleAddPatient} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest block ml-1">Patient Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
              <input type="text" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-medium" placeholder="Alice Johnson" value={newPatient.name} onChange={(e) => setNewPatient({...newPatient, name: e.target.value})} required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest block ml-1">Age</label>
              <div className="relative">
                <Heart className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                <input type="number" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-medium" placeholder="45" value={newPatient.age} onChange={(e) => setNewPatient({...newPatient, age: e.target.value})} required />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest block ml-1">Gender</label>
              <select className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-black appearance-none" value={newPatient.gender} onChange={(e) => setNewPatient({...newPatient, gender: e.target.value})}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest block ml-1">Medical Status</label>
            <div className="relative">
              <Activity className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
              <select className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-black appearance-none" value={newPatient.status} onChange={(e) => setNewPatient({...newPatient, status: e.target.value})}>
                <option value="Healthy">Healthy</option>
                <option value="Under Care">Under Care</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>
          <button type="submit" className="w-full btn-primary !py-5 mt-4">{editingId ? "Update Record" : "Register Patient"}</button>
        </form>
      </Modal>
    </div>
  );
};

export default DoctorDashboard;
