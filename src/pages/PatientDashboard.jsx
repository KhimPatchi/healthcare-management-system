import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { INITIAL_APPOINTMENTS } from '../data/mockData';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { Calendar, FileText, User, Plus, CheckCircle2, Clock, Stethoscope } from 'lucide-react';

const PatientDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useLocalStorage('healthcare_appointments', INITIAL_APPOINTMENTS);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newAppt, setNewAppt] = useState({ doctor: '', date: '', time: '09:00 AM' });
  const [editingId, setEditingId] = useState(null);

  const handleBook = (e) => {
    e.preventDefault();
    if (!newAppt.doctor || !newAppt.date) return;
    
    if (editingId) {
      setAppointments(appointments.map(a => a.id === editingId ? { ...a, ...newAppt } : a));
    } else {
      setAppointments([...appointments, { 
        ...newAppt,
        id: Date.now(), 
        patientName: user.name, 
        status: 'Pending' 
      }]);
    }
    
    setIsModalOpen(false);
    setNewAppt({ doctor: '', date: '', time: '09:00 AM' });
    setEditingId(null);
  };

  const myAppointments = appointments.filter(a => a.patientName === user.name || a.patientId === 3);

  const Overview = () => (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-8">
        <div className="w-24 h-24 bg-blue-600 rounded-[2rem] flex items-center justify-center text-white shadow-xl shadow-blue-100">
          <User className="w-12 h-12" />
        </div>
        <div className="text-center md:text-left flex-1">
          <h2 className="text-3xl font-black text-slate-900">Welcome, {user.name}</h2>
          <p className="text-slate-500 font-medium mt-1">Ready for your health checkup today?</p>
        </div>
        <button 
          onClick={() => {
            setNewAppt({ doctor: '', date: '', time: '09:00 AM' });
            setEditingId(null);
            setIsModalOpen(true);
          }}
          className="btn-primary !py-4 !px-8 flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Book Appointment</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 space-y-6">
          <h3 className="text-xl font-bold flex items-center text-blue-600">
            <Calendar className="w-5 h-5 mr-3" />
            Next Appointment
          </h3>
          {myAppointments.length > 0 ? (
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Doctor</p>
              <p className="text-xl font-bold text-slate-900 mb-4">{myAppointments[0].doctor}</p>
              <div className="flex items-center gap-4 text-slate-500 font-medium text-sm">
                <span className="flex items-center"><Calendar className="w-4 h-4 mr-2" /> {myAppointments[0].date}</span>
                <span className="flex items-center"><Clock className="w-4 h-4 mr-2" /> {myAppointments[0].time}</span>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center text-slate-400 font-medium">No upcoming visits.</div>
          )}
        </div>

        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 space-y-6">
          <h3 className="text-xl font-bold flex items-center text-green-600">
            <FileText className="w-5 h-5 mr-3" />
            Medical History
          </h3>
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 text-center">
            <p className="text-slate-400 font-medium text-sm">No new records available.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const AppointmentsList = () => (
    <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-black flex items-center text-blue-600">
          <Calendar className="w-6 h-6 mr-3" />
          My Appointments
        </h2>
        <button 
          onClick={() => {
            setNewAppt({ doctor: '', date: '', time: '09:00 AM' });
            setEditingId(null);
            setIsModalOpen(true);
          }}
          className="btn-primary flex items-center px-6"
        >
          <Plus className="w-4 h-4 mr-2" />
          Book New
        </button>
      </div>

      <Table 
        headers={['Doctor', 'Date', 'Time', 'Status']}
        data={myAppointments}
        renderRow={(a) => (
          <>
            <td className="px-6 py-4 font-bold text-slate-900">{a.doctor}</td>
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
          </>
        )}
      />
    </div>
  );

  const ProfileView = () => (
    <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 max-w-2xl mx-auto">
      <div className="flex flex-col items-center text-center space-y-6">
        <div className="w-32 h-32 bg-slate-900 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl">
          <User className="w-16 h-16" />
        </div>
        <div>
          <h2 className="text-3xl font-black text-slate-900">{user.name}</h2>
          <p className="text-blue-600 font-black uppercase tracking-[0.2em] text-sm mt-1">Verified Patient Card</p>
        </div>
        
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 text-left">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Email</p>
            <p className="font-bold text-slate-700">{user.email}</p>
          </div>
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 text-left">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Patient ID</p>
            <p className="font-bold text-slate-700">#PAT-{user.id?.toString().slice(-4) || '8812'}</p>
          </div>
        </div>

        <button 
          className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 mt-6"
          onClick={() => alert('Profile editing is currently being optimized.')}
        >
          Request Data Update
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/appointments" element={<AppointmentsList />} />
        <Route path="/records" element={<div className="bg-white p-20 rounded-[2rem] shadow-sm border border-slate-100 text-center text-slate-400 font-medium">History records are being digitized. Check back soon!</div>} />
        <Route path="/profile" element={<ProfileView />} />
      </Routes>

      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setEditingId(null); }} title={editingId ? "Reschedule Appointment" : "Schedule New Appointment"}>
        <form onSubmit={handleBook} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Select Doctor</label>
            <div className="relative">
              <Stethoscope className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
              <select 
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20 appearance-none font-bold"
                value={newAppt.doctor}
                onChange={(e) => setNewAppt({...newAppt, doctor: e.target.value})}
                required
              >
                <option value="">Choose a specialist...</option>
                <option value="Dr. Sarah Smith">Dr. Sarah Smith (Cardiology)</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Preferred Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                <input type="date" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20" value={newAppt.date} onChange={(e) => setNewAppt({...newAppt, date: e.target.value})} required />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Time Slot</label>
              <div className="relative">
                <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                <input type="time" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20" value={newAppt.time} onChange={(e) => setNewAppt({...newAppt, time: e.target.value})} required />
              </div>
            </div>
          </div>
          <button type="submit" className="w-full btn-primary !py-5 font-black uppercase tracking-widest">{editingId ? "Update Appointment" : "Confirm Appointment"}</button>
        </form>
      </Modal>
    </div>
  );
};

export default PatientDashboard;
