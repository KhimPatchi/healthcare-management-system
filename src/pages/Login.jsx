import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Shield, Stethoscope, User, Lock, Mail, Heart } from 'lucide-react';

const Login = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleAuth = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (isRegistering) {
      if (!name || !email || !password) {
        setError('Please fill in all fields');
        return;
      }
      const result = register({ name, email, password, role });
      if (result.success) {
        setSuccess('Registration successful! You can now sign in.');
        setIsRegistering(false);
      } else {
        setError(result.message);
      }
    } else {
      const result = login(email, password);
      if (result.success) {
        navigate(`/${result.user.role}`);
      } else {
        setError(result.message);
      }
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center p-6 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-50 to-slate-50">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-card rounded-[2.5rem] p-10 border-white/60 relative overflow-hidden"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-blue-400 opacity-10 rounded-full blur-2xl"></div>

        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl text-white mb-6 shadow-lg shadow-blue-200 animate-float">
            <Heart className="w-8 h-8 fill-current" />
          </div>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-3">
            {isRegistering ? 'Join Us' : 'Welcome Back'}
          </h2>
          <p className="text-slate-500 font-medium">
            {isRegistering ? 'Create your healthcare account' : 'Please select your portal and sign in'}
          </p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-bold text-center"
          >
            {error}
          </motion.div>
        )}

        {success && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 p-4 bg-green-50 border border-green-100 text-green-600 rounded-2xl text-sm font-bold text-center"
          >
            {success}
          </motion.div>
        )}

        {isRegistering && (
          <div className="grid grid-cols-3 gap-4 mb-10">
            {[
              { id: 'admin', icon: <Shield className="w-5 h-5" />, label: 'Admin' },
              { id: 'doctor', icon: <Stethoscope className="w-5 h-5" />, label: 'Doctor' },
              { id: 'patient', icon: <User className="w-5 h-5" />, label: 'Patient' },
            ].map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRole(r.id)}
                className={`flex flex-col items-center p-4 rounded-2xl transition-all border-2 ${
                  role === r.id 
                    ? 'border-blue-600 bg-blue-50/50 text-blue-600 shadow-sm' 
                    : 'border-slate-100 hover:border-blue-200 bg-white/50 text-slate-400'
                }`}
              >
                <div className={`${role === r.id ? 'scale-110' : ''} transition-transform mb-2`}>
                  {r.icon}
                </div>
                <span className="text-xs font-bold uppercase tracking-wider">{r.label}</span>
              </button>
            ))}
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-6">
          {isRegistering && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full pl-14 pr-6 py-4 bg-white/50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              <input 
                type="email" 
                placeholder="name@healthcare.com"
                className="w-full pl-14 pr-6 py-4 bg-white/50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
            <div className="relative group">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full pl-14 pr-6 py-4 bg-white/50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full btn-primary !py-5 text-lg mt-4"
          >
            {isRegistering ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-slate-500 font-medium text-sm mt-10">
          {isRegistering ? 'Already have an account?' : "Don't have an account?"}{' '}
          <span 
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError('');
              setSuccess('');
            }}
            className="text-blue-600 font-bold cursor-pointer hover:underline underline-offset-4 decoration-2"
          >
            {isRegistering ? 'Sign In' : 'Request Access / Register'}
          </span>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
