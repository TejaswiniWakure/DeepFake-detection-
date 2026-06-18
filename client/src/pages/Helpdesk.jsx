import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, MessageSquare, Mail, Send, CheckCircle2 } from 'lucide-react';

const Helpdesk = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [replyText, setReplyText] = useState({});
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/feedback/all');
      setFeedbacks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleReply = async (feedbackId) => {
    if (!replyText[feedbackId]) return;
    try {
      await axios.post('http://localhost:5000/api/feedback/reply', {
        feedbackId,
        replyMessage: replyText[feedbackId]
      });
      setStatus('success');
      setReplyText({ ...replyText, [feedbackId]: '' });
      fetchFeedbacks();
      setTimeout(() => setStatus(''), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-inter">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="text-slate-500 hover:text-slate-900">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-primary-600" /> Admin Helpdesk
            </h1>
          </div>
          {status === 'success' && (
            <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-2 shadow-sm">
              <CheckCircle2 className="w-4 h-4" /> Reply sent successfully
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-200 bg-slate-50/50">
            <h2 className="font-semibold text-slate-900">User Feedback & Tickets</h2>
          </div>
          
          {feedbacks.length === 0 ? (
            <div className="p-12 text-center text-slate-500">No feedback tickets submitted yet.</div>
          ) : (
            <div className="divide-y divide-slate-200">
              {feedbacks.map((ticket) => (
                <div key={ticket._id} className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-bold text-slate-900">{ticket.name}</h3>
                        <span className="text-sm text-slate-500 flex items-center gap-1"><Mail className="w-3 h-3"/> {ticket.email}</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${ticket.status === 'New' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                          {ticket.status}
                        </span>
                      </div>
                      <p className="text-xs text-primary-600 font-semibold uppercase tracking-wider mb-2">{ticket.category}</p>
                      <p className="text-sm text-slate-700 bg-slate-50 p-4 rounded-lg border border-slate-100">{ticket.message}</p>
                    </div>
                    <span className="text-xs text-slate-400">{new Date(ticket.createdAt).toLocaleString()}</span>
                  </div>

                  {ticket.replies && ticket.replies.length > 0 && (
                    <div className="ml-8 mt-4 space-y-3 border-l-2 border-primary-200 pl-4">
                      {ticket.replies.map((reply, idx) => (
                        <div key={idx} className="bg-primary-50 p-3 rounded-lg">
                          <p className="text-xs font-bold text-primary-700 mb-1">Reply from Admin</p>
                          <p className="text-sm text-slate-700">{reply.message}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex items-end gap-2">
                    <textarea 
                      className="flex-1 bg-white border border-slate-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none resize-none"
                      rows="2"
                      placeholder="Type a reply to send to the user's email..."
                      value={replyText[ticket._id] || ''}
                      onChange={(e) => setReplyText({...replyText, [ticket._id]: e.target.value})}
                    ></textarea>
                    <button 
                      onClick={() => handleReply(ticket._id)}
                      className="bg-primary-600 text-white p-2 rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Helpdesk;
