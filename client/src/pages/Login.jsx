import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/login', { email, password });
      localStorage.setItem('isAuthenticated', 'true');
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-inter">
      {/* Left Branding Side */}
      <div className="hidden md:flex md:w-1/2 bg-primary-900 relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-600/30 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-purple/20 blur-3xl rounded-full"></div>
        
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2 mb-16">
            <Eye className="w-8 h-8 text-white" />
            <span className="font-outfit font-bold text-2xl text-white tracking-tight">TruthLens</span>
          </Link>
          <h1 className="text-4xl lg:text-5xl font-outfit font-bold text-white leading-tight mb-6">
            Secure your digital ecosystem.
          </h1>
          <p className="text-primary-100 text-lg max-w-md">
            The enterprise standard for detecting AI-generated media and deepfakes with 99.8% precision.
          </p>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 text-white mb-2">
            <ShieldCheck className="w-5 h-5 text-green-400" />
            <span className="font-medium">SOC 2 Type II Certified</span>
          </div>
          <p className="text-sm text-primary-200">Bank-grade encryption for all processed data.</p>
        </div>
      </div>

      {/* Right Form Side */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          <div className="md:hidden flex items-center gap-2 mb-10">
            <div className="bg-primary-600 text-white p-1.5 rounded-lg">
              <Eye className="w-5 h-5" />
            </div>
            <span className="font-outfit font-bold text-xl text-slate-900">TruthLens</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-outfit font-bold text-slate-900 mb-2">Welcome back</h2>
            <p className="text-slate-500">Sign in to your account to continue.</p>
          </div>

          {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-slate-900"
                  placeholder="name@company.com"
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-slate-700">Password</label>
                <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-700">Forgot password?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-slate-900"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 py-3 mt-4">
              Sign in <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-slate-600">
            Don't have an account? <Link to="/register" className="font-semibold text-primary-600 hover:text-primary-700">Request access</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
