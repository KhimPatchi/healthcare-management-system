import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = localStorage.getItem('healthcare_users_list');
    return saved ? JSON.parse(saved) : [
      { email: 'admin@healthcare.com', password: 'admin123', role: 'admin', name: 'System Administrator' },
      { email: 'doctor@healthcare.com', password: 'doctor123', role: 'doctor', name: 'Dr. Sarah Smith' },
      { email: 'patient@healthcare.com', password: 'patient123', role: 'patient', name: 'Alice Johnson' },
    ];
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('healthcare_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    localStorage.setItem('healthcare_users_list', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  const login = (email, password) => {
    const foundUser = registeredUsers.find(a => a.email === email && a.password === password);
    
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('healthcare_user', JSON.stringify(foundUser));
      return { success: true, user: foundUser };
    }

    return { success: false, message: 'Invalid email or password' };
  };

  const register = (userData) => {
    if (registeredUsers.find(u => u.email === userData.email)) {
      return { success: false, message: 'Email already exists' };
    }
    const newUser = { ...userData, id: Date.now() };
    setRegisteredUsers([...registeredUsers, newUser]);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('healthcare_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, role: user?.role, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
