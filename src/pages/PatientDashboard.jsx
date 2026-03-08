import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { INITIAL_APPOINTMENTS } from '../data/mockData';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { Calendar, FileText, User, Plus, CheckCircle2, Clock, Stethoscope } from 'lucide-react';

const PatientDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('healthcare_appointments');
    return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newAppt, setNewAppt] = useState({ doctor: '', date: '', time: '09:00 AM' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem('healthcare_appointments', JSON.stringify(appointments));
  }, [appointments]);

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
        status: 'Confirmed' 
      }]);
    }
    
    setIsModalOpen(false);
    setNewAppt({ doctor: '', date: '', time: '09:00 AM' });
    setEditingId(null);
  };

  const handleEdit = (appt) => {
    setNewAppt({ doctor: appt.doctor, date: appt.date, time: appt.time });
    setEditingId(appt.id);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      setAppointments(appointments.filter(a => a.id !== id));
    }
  };

  const myAppointments = appointments.filter(a => a.patientName === user.name || a.patientId === 3);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Welcome, {user.name}</h1>
          <p className="text-slate-500 font-medium tracking-tight whitespace-nowrap overflow-hidden text-ellipsis max-w-[300px] sm:max-w-none">
            Your health journey and appointments
          </p>
        </div>
        <button 
          onClick={() => {
            setNewAppt({ doctor: '', date: '', time: '09:00 AM' });
            setEditingId(null);
            setIsModalOpen(true);
          }}
          className="btn-primary flex items-center justify-center space-x-2 px-8"
        >
          <Plus className="w-5 h-5 mr-1" />
          <span>Book New Appointment</span>
        </button>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setEditingId(null); }} 
        title={editingId ? "Reschedule Appointment" : "Schedule New Appointment"}
      >
        <form onSubmit={handleBook} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Select Doctor</label>
            <div className="relative">
              <Stethoscope className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
              <select 
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20 appearance-none"
                value={newAppt.doctor}
                onChange={(e) => setNewAppt({...newAppt, doctor: e.target.value})}
                required
              >
                <option value="">Choose a specialist...</option>
                <option value="Dr. Sarah Smith">Dr. Sarah Smith (Cardiology)</option>
                <option value="Dr. Michael Chen">Dr. Michael Chen (General)</option>
                <option value="Dr. Emily Blunt">Dr. Emily Blunt (Pediatrics)</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Preferred Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                <input 
                  type="date" 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20"
                  value={newAppt.date}
                  onChange={(e) => setNewAppt({...newAppt, date: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Time Slot</label>
              <div className="relative">
                <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                <input 
                  type="time" 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20"
                  value={newAppt.time}
                  onChange={(e) => setNewAppt({...newAppt, time: e.target.value})}
                  required
                />
              </div>
            </div>
          </div>
          <button type="submit" className="w-full btn-primary !py-5">{editingId ? "Update Appointment" : "Confirm Appointment"}</button>
        </form>
      </Modal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold mb-6 flex items-center text-blue-600">
              <Calendar className="w-5 h-5 mr-3" />
              My Appointments
            </h2>
            <Table 
              headers={['Doctor', 'Date', 'Time', 'Status']}
              data={myAppointments}
              onEdit={handleEdit}
              onDelete={handleDelete}
              renderRow={(a) => (
                <>
                  <td className="px-6 py-4 font-bold text-slate-900">{a.doctor}</td>
                  <td className="px-6 py-4 text-slate-500">{a.date}</td>
                  <td className="px-6 py-4 text-slate-500">{a.time}</td>
                  <td className="px-6 py-4">
                    <span className="flex items-center text-green-600 font-bold text-xs uppercase bg-green-50 px-3 py-1 rounded-full border border-green-100 w-fit">
                      <CheckCircle2 className="w-3 h-3 mr-1.5" />
                      {a.status}
                    </span>
                  </td>
                </>
              )}
            />
            {myAppointments.length === 0 && (
              <div className="text-center py-10">
                <p className="text-slate-400 font-medium">No appointments scheduled yet.</p>
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold mb-6 flex items-center text-green-600">
              <FileText className="w-5 h-5 mr-3" />
              Your Medical Records
            </h2>
            <div className="p-10 border-2 border-dashed border-slate-100 rounded-3xl text-center bg-slate-50/30">
              <p className="text-slate-400 font-bold mb-2">No recent lab results found.</p>
              <p className="text-slate-400 text-sm mb-6">Your medical history will appear here once updated by your doctor.</p>
              <button className="text-blue-600 font-bold hover:underline underline-offset-4">Request Records</button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 opacity-50 rounded-full -mr-8 -mt-8 grayscale group-hover:grayscale-0 transition-all"></div>
            <div className="flex flex-col items-center text-center mb-8 relative">
              <div className="w-24 h-24 bg-blue-600 rounded-[2rem] flex items-center justify-center text-white mb-6 shadow-xl shadow-blue-100 group-hover:rotate-6 transition-transform">
                <User className="w-12 h-12" />
              </div>
              <h2 className="text-2xl font-black text-slate-900">{user.name}</h2>
              <p className="text-blue-600 font-bold text-sm tracking-widest uppercase">Verified Patient</p>
            </div>
            
            <div className="space-y-6 mb-8">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-100 transition-colors">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Email</label>
                <p className="font-bold text-slate-700">{user.email}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-100 transition-colors">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Patient ID</label>
                <p className="font-bold text-slate-700">#PAT-{user.id?.toString().slice(-4) || '8812'}</p>
              </div>
            </div>

            <button 
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
              onClick={() => alert('Profile editing is currently being optimized.')}
            >
              Update Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
