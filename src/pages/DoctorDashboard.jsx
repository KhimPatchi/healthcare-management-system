import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { INITIAL_PATIENTS, INITIAL_APPOINTMENTS } from '../data/mockData';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { Plus, Users, Stethoscope, ClipboardList, Search, User, Heart, Activity, Calendar, CheckCircle2 } from 'lucide-react';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const [patients, setPatients] = useLocalStorage('healthcare_patients', INITIAL_PATIENTS);
  const [appointments, setAppointments] = useLocalStorage('healthcare_appointments', INITIAL_APPOINTMENTS);
  const [consultations] = useLocalStorage('healthcare_consultations', []);
  const [prescriptions] = useLocalStorage('healthcare_prescriptions', []);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPatient, setNewPatient] = useState({ name: '', age: '', gender: 'Male', status: 'Healthy' });
  const [editingId, setEditingId] = useState(null);

  // Filter appointments for this specific doctor
  const myAppointments = appointments.filter(a => a.doctor === user.name);
  const handleStatusChange = (id, newStatus) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, status: newStatus } : a));
  };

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

  const Overview = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<Users className="w-6 h-6" />} label="My Patients" value={patients.length} color="bg-blue-500 text-blue-500" />
        <StatCard icon={<Calendar className="w-6 h-6" />} label="Upcoming Appointments" value={myAppointments.length} color="bg-green-500 text-green-500" />
        <StatCard icon={<ClipboardList className="w-6 h-6" />} label="Prescriptions" value={prescriptions.length} color="bg-orange-500 text-orange-500" />
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-8">
        <h2 className="text-2xl font-black flex items-center text-blue-600">
          <Calendar className="w-6 h-6 mr-3" />
          Today's Appointments
        </h2>
        <Table 
          headers={['Patient', 'Date', 'Time', 'Status', 'Actions']}
          data={myAppointments}
          renderRow={(a) => (
            <>
              <td className="px-6 py-4 font-bold text-slate-900">{a.patientName}</td>
              <td className="px-6 py-4 text-slate-500 font-medium">{a.date}</td>
              <td className="px-6 py-4 text-slate-500 font-medium">{a.time}</td>
              <td className="px-6 py-4">
                <span className={`flex items-center font-bold text-xs uppercase px-3 py-1 rounded-full border w-fit ${
                  a.status === 'Confirmed' ? 'text-green-600 bg-green-50 border-green-100' : 
                  a.status === 'Cancelled' ? 'text-red-600 bg-red-50 border-red-100' :
                  'text-orange-600 bg-orange-50 border-orange-100'
                }`}>
                  <CheckCircle2 className="w-3 h-3 mr-1.5" />
                  {a.status}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleStatusChange(a.id, 'Confirmed')}
                    className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => handleStatusChange(a.id, 'Cancelled')}
                    className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    <Plus className="w-5 h-5 rotate-45" />
                  </button>
                </div>
              </td>
            </>
          )}
        />
      </div>
    </div>
  );

  const PatientRecords = () => (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <h2 className="text-2xl font-black flex items-center">
          <Users className="w-6 h-6 mr-3 text-blue-600" />
          Patient Records
        </h2>
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
          <input 
            type="text" 
            placeholder="Search patients..."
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
        <Plus className="w-6 h-6 mr-3" />
        Register New Patient Record
      </button>
    </div>
  );

  const PlaceholderSection = ({ title, icon }) => (
    <div className="bg-white p-20 rounded-[2.5rem] shadow-sm border border-slate-100 text-center space-y-6">
      <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto text-slate-300">
        {icon}
      </div>
      <div>
        <h2 className="text-2xl font-black text-slate-900">{title}</h2>
        <p className="text-slate-500 font-medium mt-2">This section is being prepared for your next consultation.</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-slate-900 mb-2">Doctor's Portal</h1>
          <p className="text-slate-500 font-medium">Manage patient care and medical records</p>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/patients" element={<PatientRecords />} />
        <Route path="/consultations" element={<PlaceholderSection title="Consultation History" icon={<Stethoscope className="w-8 h-8" />} />} />
        <Route path="/prescriptions" element={<PlaceholderSection title="Digital Prescriptions" icon={<ClipboardList className="w-8 h-8" />} />} />
      </Routes>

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
