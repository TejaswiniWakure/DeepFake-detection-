import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Settings as SettingsIcon, ArrowLeft, User, Bell, Shield, Key } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-inter">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 flex items-center gap-4">
          <Link to="/dashboard" className="text-slate-500 hover:text-slate-900">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <SettingsIcon className="w-6 h-6 text-slate-500" /> Account Settings
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar Nav */}
          <div className="md:col-span-1 space-y-2">
            <button 
              onClick={() => setActiveTab('profile')}
              className={`w-full text-left px-4 py-2.5 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors ${activeTab === 'profile' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-100'}`}>
              <User className="w-4 h-4" /> Profile
            </button>
             <button 
              onClick={() => setActiveTab('security')}
              className={`w-full text-left px-4 py-2.5 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors ${activeTab === 'security' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-100'}`}>
              <Shield className="w-4 h-4" /> Security
            </button>
             <button 
              onClick={() => setActiveTab('notifications')}
              className={`w-full text-left px-4 py-2.5 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors ${activeTab === 'notifications' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-100'}`}>
              <Bell className="w-4 h-4" /> Notifications
            </button>
             <button 
              onClick={() => setActiveTab('api')}
              className={`w-full text-left px-4 py-2.5 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors ${activeTab === 'api' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-100'}`}>
              <Key className="w-4 h-4" /> API Keys
            </button>
          </div>
          
          {/* Content Area */}
          <div className="md:col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-6">Profile Information</h2>
                <form className="space-y-5">
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                      <input type="text" defaultValue="Jane" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary-500 text-slate-900" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                      <input type="text" defaultValue="Doe" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary-500 text-slate-900" />
                    </div>
                  </div>
                  <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                      <input type="email" defaultValue="jane@company.com" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary-500 text-slate-900" />
                  </div>
                  <div className="pt-4">
                    <button type="button" className="btn-primary">Save Changes</button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-6">Security Settings</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-slate-700 mb-2">Change Password</h3>
                    <input type="password" placeholder="Current Password" className="w-full px-4 py-2 mb-3 bg-slate-50 border border-slate-200 rounded-lg" />
                    <input type="password" placeholder="New Password" className="w-full px-4 py-2 mb-3 bg-slate-50 border border-slate-200 rounded-lg" />
                    <button type="button" className="btn-primary py-2 text-sm mt-2">Update Password</button>
                  </div>
                  <hr className="border-slate-100" />
                  <div>
                    <h3 className="text-sm font-medium text-slate-700 mb-2">Two-Factor Authentication (2FA)</h3>
                    <p className="text-sm text-slate-500 mb-3">Add an extra layer of security to your account.</p>
                    <button type="button" className="btn-secondary py-2 text-sm">Enable 2FA</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-6">Notification Preferences</h2>
                <div className="space-y-4">
                  <label className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked className="w-4 h-4 text-primary-600 rounded border-slate-300" />
                    <span className="text-sm text-slate-700">Email me when a scan detects a high-threat Deepfake</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked className="w-4 h-4 text-primary-600 rounded border-slate-300" />
                    <span className="text-sm text-slate-700">Send weekly analytics report</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 text-primary-600 rounded border-slate-300" />
                    <span className="text-sm text-slate-700">Notify me of new TruthLens engine updates</span>
                  </label>
                  <div className="pt-4">
                    <button type="button" className="btn-primary text-sm py-2">Save Preferences</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'api' && (
              <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-6">API Keys</h2>
                <p className="text-sm text-slate-500 mb-4">Use these keys to authenticate your backend services with TruthLens API.</p>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mb-4 flex justify-between items-center">
                  <code className="text-sm text-slate-700">tl_live_**********************893a</code>
                  <button className="text-primary-600 text-sm font-medium hover:underline">Copy</button>
                </div>
                <button type="button" className="btn-secondary py-2 text-sm">Generate New Key</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
