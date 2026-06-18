import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import { Eye, Activity, Image as ImageIcon, History, LogOut, Settings, BarChart3, AlertTriangle, CheckCircle2, ShieldAlert, Bell, Search, Menu } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const fetchScans = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/detect/scans');
        setScans(res.data);
      } catch (err) {
        console.error('Failed to fetch scans', err);
      } finally {
        setLoading(false);
      }
    };
    fetchScans();
  }, []);

  // Compute analytics
  const totalScans = scans.length;
  const fakeScans = scans.filter(s => s.isFake).length;
  const authenticScans = totalScans - fakeScans;
  const fakeRate = totalScans > 0 ? Math.round((fakeScans / totalScans) * 100) : 0;

  const pieData = [
    { name: 'Authentic', value: authenticScans || 1, color: '#10b981' }, 
    { name: 'Deepfakes', value: fakeScans, color: '#ef4444' }, 
  ];

  const activityData = [
    { name: 'Recent', scans: totalScans, fakes: fakeScans },
  ];

  const navItems = [
    { icon: BarChart3, label: 'Overview', path: '/dashboard' },
    { icon: ImageIcon, label: 'AI Scanner', path: '/detect' },
    { icon: ShieldAlert, label: 'Threat Center', path: '/threat-center' },
    { icon: History, label: 'Reports', path: '/reports' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex font-inter overflow-hidden">
      {/* Sidebar */}
      <aside className={`bg-white border-r border-slate-200 flex flex-col fixed h-full z-20 transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200">
          {isSidebarOpen ? (
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary-600 text-white p-1 rounded">
                <Eye className="w-5 h-5" />
              </div>
              <span className="font-outfit font-bold text-lg text-slate-900 tracking-tight">TruthLens</span>
            </Link>
          ) : (
             <Link to="/" className="mx-auto bg-primary-600 text-white p-1 rounded">
                <Eye className="w-5 h-5" />
             </Link>
          )}
        </div>
        
        <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {isSidebarOpen && <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Menu</p>}
          
          {navItems.map((item, idx) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={idx} 
                to={item.path} 
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
                  isActive 
                  ? 'bg-primary-50 text-primary-700' 
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                } ${!isSidebarOpen && 'justify-center'}`}
                title={item.label}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-primary-600' : 'text-slate-400'}`} />
                {isSidebarOpen && <span>{item.label}</span>}
              </Link>
            )
          })}
        </div>

        <div className="p-4 border-t border-slate-200">
           <Link to="/login" className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-slate-600 hover:bg-slate-100 transition-colors ${!isSidebarOpen && 'justify-center'}`}>
            <LogOut className="w-5 h-5 text-slate-400" />
            {isSidebarOpen && <span>Sign out</span>}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="text-slate-400 hover:text-slate-600">
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative hidden md:block">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="text" placeholder="Search scans..." className="pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 w-64" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="w-5 h-5" />
              {scans.length > 0 && (
                <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full border-2 border-white">
                  {scans.length}
                </span>
              )}
            </button>
            <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm border border-primary-200 cursor-pointer">
              AD
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Workspace Overview</h1>
              <p className="text-slate-500 text-sm mt-1">Analytics and threat intelligence derived from actual user data.</p>
            </div>
            <Link to="/detect" className="btn-primary flex items-center gap-2">
              <ImageIcon className="w-4 h-4" /> New Scan
            </Link>
          </div>

          {loading ? (
             <div className="text-center py-20 text-slate-400">Loading metrics...</div>
          ) : (
            <>
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col">
                  <span className="text-sm font-medium text-slate-500 mb-2">Total Scans</span>
                  <div className="flex items-end justify-between">
                    <h3 className="text-3xl font-bold text-slate-900 font-outfit">{totalScans}</h3>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col">
                  <span className="text-sm font-medium text-slate-500 mb-2">Authentic Media</span>
                  <div className="flex items-end justify-between">
                    <h3 className="text-3xl font-bold text-slate-900 font-outfit">{authenticScans}</h3>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col">
                  <span className="text-sm font-medium text-slate-500 mb-2">Threats Detected</span>
                  <div className="flex items-end justify-between">
                    <h3 className="text-3xl font-bold text-slate-900 font-outfit">{fakeScans}</h3>
                  </div>
                </div>
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Area Chart */}
                <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm lg:col-span-2">
                  <h3 className="font-semibold text-slate-900 mb-6">Scan Activity Summary</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={activityData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorFakes" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                        <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                        <Area type="monotone" dataKey="scans" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorScans)" />
                        <Area type="monotone" dataKey="fakes" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorFakes)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Pie Chart */}
                <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col">
                  <h3 className="font-semibold text-slate-900 mb-2">Detection Ratio</h3>
                  <div className="flex-1 relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                          stroke="none"
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-2xl font-bold text-slate-900">{fakeRate}%</span>
                      <span className="text-xs text-slate-500">Fake Rate</span>
                    </div>
                  </div>
                  <div className="flex justify-center gap-4 mt-2">
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500"></div><span className="text-xs text-slate-600">Authentic</span></div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div><span className="text-xs text-slate-600">Deepfake</span></div>
                  </div>
                </div>
              </div>

              {/* Recent Activity Table */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
                  <h2 className="font-semibold text-slate-900">Recent Scans</h2>
                </div>
                <div className="overflow-x-auto">
                  {scans.length === 0 ? (
                    <div className="p-8 text-center text-slate-500 text-sm">No scans performed yet. Go to AI Scanner to begin.</div>
                  ) : (
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        <tr>
                          <th className="px-6 py-3">Scan ID</th>
                          <th className="px-6 py-3">Date</th>
                          <th className="px-6 py-3">Result</th>
                          <th className="px-6 py-3">AI Confidence</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {scans.map((scan) => (
                          <tr key={scan._id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{scan._id.slice(-8)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{new Date(scan.createdAt).toLocaleString()}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                                scan.isFake 
                                  ? 'bg-red-50 text-red-700 border-red-200' 
                                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              }`}>
                                {scan.isFake ? <AlertTriangle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                                {scan.prediction}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center gap-3">
                                <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                  <div 
                                    className={`h-full ${scan.isFake ? 'bg-red-500' : 'bg-emerald-500'}`} 
                                    style={{ width: `${scan.confidenceScore}%` }}
                                  ></div>
                                </div>
                                <span className="text-sm text-slate-600 font-medium">{scan.confidenceScore}%</span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
