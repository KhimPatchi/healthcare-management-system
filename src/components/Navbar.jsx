import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Heart, LogIn, LogOut, User, Bell } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 h-20 bg-white/70 backdrop-blur-xl border-b border-white/20 z-50 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform duration-300">
            <Heart className="w-7 h-7 fill-current" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-slate-900 hidden sm:block">
            Health<span className="text-blue-600">Care</span>
          </span>
        </Link>

        <div className="flex items-center space-x-6">
          {user ? (
            <div className="flex items-center space-x-6">
              <button className="p-3 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-2xl transition-all relative">
                <Bell className="w-6 h-6" />
                <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
              </button>
              
              <div className="h-10 w-[1px] bg-slate-200 hidden sm:block"></div>

              <div className="flex items-center space-x-4">
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-sm font-black text-slate-900 leading-none">{user.name}</span>
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1 px-2 py-0.5 bg-blue-50 rounded-full">{user.role}</span>
                </div>
                <Link 
                  to={`/${user.role}`}
                  className="w-11 h-11 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                >
                  <User className="w-6 h-6" />
                </Link>
                <button 
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          ) : (
            <Link 
              to="/login"
              className="btn-primary !px-6 !py-3 flex items-center text-sm"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
