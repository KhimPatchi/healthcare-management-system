export const INITIAL_USERS = [
  { id: 1, name: 'System Administrator', email: 'admin@healthcare.com', role: 'admin', department: 'Administration' },
  { id: 2, name: 'Dr. Sarah Smith', email: 'doctor@example.com', role: 'doctor', department: 'Cardiology' },
  { id: 3, name: 'Alice Johnson', email: 'patient@example.com', role: 'patient', department: 'General' },
];

export const INITIAL_DEPARTMENTS = [
  { id: 1, name: 'Cardiology', head: 'Dr. Sarah Smith', staff: 12 },
  { id: 2, name: 'General Medicine', head: 'Dr. Sarah Smith', staff: 8 },
  { id: 3, name: 'Emergency', head: 'Dr. Sarah Smith', staff: 25 },
];

export const INITIAL_PATIENTS = [
  { id: 1, name: 'Alice Johnson', age: 28, gender: 'Female', status: 'Healthy' },
  { id: 2, name: 'Bob Brown', age: 45, gender: 'Male', status: 'Recovering' },
];

export const INITIAL_APPOINTMENTS = [
  { id: 1, patientId: 3, patientName: 'Patient Alice', doctor: 'Dr. Sarah Smith', date: '2026-03-10', time: '10:00 AM', status: 'Scheduled' },
];
