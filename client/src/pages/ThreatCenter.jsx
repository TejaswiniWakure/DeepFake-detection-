import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Activity, AlertTriangle } from 'lucide-react';

const ThreatCenter = () => {
  return (
    <div className="min-h-screen bg-slate-50 p-8 font-inter">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex items-center gap-4">
          <Link to="/dashboard" className="text-slate-500 hover:text-slate-900">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-red-500" /> Threat Intelligence Center
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-500 mb-2">Global Threat Level</h3>
            <p className="text-3xl font-bold text-amber-500">Elevated</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <h3 className="text-sm font-semibold text-slate-500 mb-2">Active GAN Signatures</h3>
            <p className="text-3xl font-bold text-slate-900">1,204</p>
          </div>
           <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <h3 className="text-sm font-semibold text-slate-500 mb-2">Recent Deepfakes Blocked</h3>
            <p className="text-3xl font-bold text-emerald-500">8,492</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <h2 className="font-semibold text-slate-900">Latest Threat Advisories</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {[1, 2, 3].map((i) => (
               <div key={i} className="p-6 flex items-start gap-4">
                <div className="p-2 bg-red-50 text-red-500 rounded-lg">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">New FaceSwap Algorithm Detected (V2.4)</h4>
                  <p className="text-sm text-slate-500 mt-1">Our network has identified a new variant of high-resolution GANs specifically targeting identity spoofing. Signatures updated.</p>
                  <span className="text-xs text-slate-400 mt-2 block">2 hours ago</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreatCenter;
