import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks';
import { UserRole } from '../../types';
import { GraduationCap, Users, LayoutDashboard, Lock, ArrowRight, ShieldCheck } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [email, setEmail] = useState('abebe.b@stem.ethiopianairlines.com');
  const [password, setPassword] = useState('••••••••••••');

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    if (role === 'student') {
      setEmail('abebe.b@stem.ethiopianairlines.com');
    } else if (role === 'mentor') {
      setEmail('bethlehem.t@ethiopianairlines.com');
    } else if (role === 'admin') {
      setEmail('solomon.h@ethiopianairlines.com');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(selectedRole);
    if (selectedRole === 'student') navigate('/student/dashboard');
    else if (selectedRole === 'mentor') navigate('/mentor/dashboard');
    else if (selectedRole === 'admin') navigate('/admin/dashboard');
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-xl font-bold text-slate-900">Sign In to Your Portal</h2>
        <p className="text-xs text-slate-500">Select your account role to log in</p>
      </div>

      {/* Role selector tabs */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => handleRoleSelect('student')}
          className={`p-3 rounded-lg border text-center transition-all ${
            selectedRole === 'student'
              ? 'border-[#0B6B3A] bg-emerald-50/60 text-[#0B6B3A] font-bold shadow-2xs'
              : 'border-slate-200 hover:bg-slate-50 text-slate-600'
          }`}
        >
          <GraduationCap className="w-5 h-5 mx-auto mb-1 text-[#0B6B3A]" />
          <span className="block text-xs">Student</span>
        </button>

        <button
          type="button"
          onClick={() => handleRoleSelect('mentor')}
          className={`p-3 rounded-lg border text-center transition-all ${
            selectedRole === 'mentor'
              ? 'border-[#C89B3C] bg-amber-50/60 text-amber-800 font-bold shadow-2xs'
              : 'border-slate-200 hover:bg-slate-50 text-slate-600'
          }`}
        >
          <Users className="w-5 h-5 mx-auto mb-1 text-[#C89B3C]" />
          <span className="block text-xs">Mentor</span>
        </button>

        <button
          type="button"
          onClick={() => handleRoleSelect('admin')}
          className={`p-3 rounded-lg border text-center transition-all ${
            selectedRole === 'admin'
              ? 'border-slate-800 bg-slate-100 text-slate-900 font-bold shadow-2xs'
              : 'border-slate-200 hover:bg-slate-50 text-slate-600'
          }`}
        >
          <LayoutDashboard className="w-5 h-5 mx-auto mb-1 text-slate-800" />
          <span className="block text-xs">Admin</span>
        </button>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">ET STEM Account ID / Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-2.5 border border-slate-200 rounded-md bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#0B6B3A]"
          />
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-2.5 border border-slate-200 rounded-md bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#0B6B3A]"
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <label className="flex items-center space-x-1.5 cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded text-[#0B6B3A]" />
            <span>Remember session</span>
          </label>
          <a href="#" className="text-[#0B6B3A] hover:underline">Forgot password?</a>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center space-x-2 text-xs font-bold text-white bg-[#0B6B3A] hover:bg-[#08522C] py-3 rounded-md shadow-xs transition-colors"
        >
          <span>Login as {selectedRole.toUpperCase()}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
