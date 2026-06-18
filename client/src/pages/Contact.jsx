import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Mail, MessageSquare, Send, CheckCircle2, ChevronDown, Eye, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'Technical Support',
    message: ''
  });
  const [status, setStatus] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/feedback/submit', formData);
      setStatus('success');
      setFormData({ name: '', email: '', category: 'Technical Support', message: '' });
      setTimeout(() => setStatus(''), 5000);
    } catch (err) {
      console.error(err);
      setStatus('error');
      setTimeout(() => setStatus(''), 5000);
    }
  };

  const supportFaqs = [
    { q: "What is your average response time?", a: "For enterprise customers, our SLA guarantees a response within 1 hour. Standard users typically receive responses within 24 hours." },
    { q: "Do you offer technical integration support?", a: "Yes, our engineering team can assist with API integration, on-premise deployment, and custom pipeline setups." },
    { q: "How do I report a false positive?", a: "You can select 'False Positive Report' in the form below and attach the Scan ID. This helps train our models." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-inter">
      {/* Simple Header */}
      <nav className="w-full bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
             <div className="bg-primary-600 text-white p-1.5 rounded-lg">
              <Eye className="w-5 h-5" />
            </div>
            <span className="font-outfit font-bold text-xl text-slate-900 tracking-tight">TruthLens</span>
          </Link>
          
          {localStorage.getItem('isAuthenticated') === 'true' ? (
            <Link to="/dashboard" className="text-sm font-medium text-slate-600 hover:text-primary-600">Back to Dashboard</Link>
          ) : (
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-primary-600">Back to Home</Link>
          )}
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Support is Online (Avg. reply 2m)
          </div>
          <h1 className="text-4xl font-outfit font-bold text-slate-900 mb-4">How can we help you?</h1>
          <p className="text-slate-600">Our team of AI forensic experts and engineers are standing by to assist you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="w-10 h-10 bg-primary-50 text-primary-600 rounded-lg flex items-center justify-center mb-4">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg mb-1">Email Support</h3>
              <p className="text-slate-500 text-sm mb-4">Drop us a line and we'll get back to you.</p>
              <a href="mailto:tejaswiniwakure542@gmail.com" className="text-primary-600 font-medium hover:underline">tejaswiniwakure542@gmail.com</a>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
               <div className="w-10 h-10 bg-accent-cyan/10 text-accent-cyan rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg mb-1">24/7 AI Assistant</h3>
              <p className="text-slate-500 text-sm mb-4">Get instant answers by clicking the chat icon in the bottom right corner.</p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <h3 className="font-bold text-lg mb-4">Support FAQs</h3>
              <div className="space-y-3">
                {supportFaqs.map((faq, i) => (
                  <div key={i} className="border border-slate-100 rounded-xl overflow-hidden">
                    <button 
                      className="w-full p-3 flex justify-between items-center text-left text-sm font-medium bg-slate-50 hover:bg-slate-100"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    >
                      {faq.q}
                      <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="px-3 py-3 text-xs text-slate-600 bg-white"
                        >
                          {faq.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Feedback Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-soft relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary-gradient"></div>
              
              <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
                    <input type="text" required 
                      value={formData.name} onChange={(e)=>setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all" placeholder="Jane Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                    <input type="email" required 
                      value={formData.email} onChange={(e)=>setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all" placeholder="jane@company.com" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">How can we help?</label>
                  <select 
                    value={formData.category} onChange={(e)=>setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all">
                    <option>Technical Support</option>
                    <option>Billing Question</option>
                    <option>Feature Request</option>
                    <option>False Positive Report</option>
                    <option>Other Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                  <textarea required rows="5" 
                    value={formData.message} onChange={(e)=>setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all" placeholder="Tell us more about your issue..."></textarea>
                </div>

                <div className="pt-2">
                  <button type="submit" className="btn-primary w-full md:w-auto flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" /> Submit Request
                  </button>
                </div>
              </form>

              {/* Toast Notification */}
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-xl"
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium">Message sent successfully! We'll be in touch.</span>
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-xl"
                  >
                    <AlertTriangle className="w-5 h-5" />
                    <span className="text-sm font-medium">Failed to send message. Please try again later.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
