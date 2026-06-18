import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Eye, Mail, Lock, User, ArrowRight, Building, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [company, setCompany] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      await axios.post('http://localhost:5000/api/auth/register', {
        name, email, password, company
      });
      localStorage.setItem('isAuthenticated', 'true');
      // Redirect to dashboard on success
      navigate('/dashboard');
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Failed to connect to the server. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-inter">
      {/* Right Form Side */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-white z-10 border-r border-slate-200">
        <div className="w-full max-w-md">
          <div className="md:hidden flex items-center gap-2 mb-10">
            <div className="bg-primary-600 text-white p-1.5 rounded-lg">
              <Eye className="w-5 h-5" />
            </div>
            <span className="font-outfit font-bold text-xl text-slate-900">TruthLens</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-outfit font-bold text-slate-900 mb-2">Create an account</h2>
            <p className="text-slate-500">Start verifying media authenticity today.</p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium flex items-start gap-2"
              >
                <AlertTriangle className="w-5 h-5 flex-shrink-0" /> 
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e)=>setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-slate-900"
                  placeholder="Jane Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Company (Optional)</label>
              <div className="relative">
                <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  value={company}
                  onChange={(e)=>setCompany(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-slate-900"
                  placeholder="Acme Corp"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Work Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-slate-900"
                  placeholder="jane@company.com"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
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

            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 py-3 mt-6">
              Create Account <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-xs text-slate-500 text-center mt-4">By creating an account, you agree to our Terms of Service and Privacy Policy.</p>
          </form>

          <div className="mt-8 text-center text-sm text-slate-600">
            Already have an account? <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700">Log in</Link>
          </div>
        </div>
      </div>

      {/* Left Branding Side */}
      <div className="hidden md:flex md:w-1/2 bg-slate-50 relative flex-col items-center justify-center p-12 overflow-hidden">
         {/* Decorative grid pattern background */}
         <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
         
         <div className="relative z-10 max-w-md text-center">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-soft border border-slate-200 flex items-center justify-center mx-auto mb-8">
               <Eye className="w-8 h-8 text-primary-600" />
            </div>
            <h2 className="text-2xl font-outfit font-bold text-slate-900 mb-4">Join 10,000+ analysts</h2>
            <p className="text-slate-600 mb-8">Organizations worldwide rely on TruthLens to combat digital misinformation and secure their platforms.</p>
            
            <div className="grid grid-cols-2 gap-4 text-left">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="font-bold text-2xl text-slate-900 font-outfit">99.8%</div>
                <div className="text-xs text-slate-500 font-medium">Detection Accuracy</div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="font-bold text-2xl text-slate-900 font-outfit">0.4s</div>
                <div className="text-xs text-slate-500 font-medium">Avg. Analysis Time</div>
              </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Register;
