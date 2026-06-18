import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Detection from './pages/Detection';
import Login from './pages/Login';
import Register from './pages/Register';
import Contact from './pages/Contact';
import ThreatCenter from './pages/ThreatCenter';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Helpdesk from './pages/Helpdesk';
import AIAssistant from './components/AIAssistant';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/detect" element={<Detection />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/threat-center" element={<ThreatCenter />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/helpdesk" element={<Helpdesk />} />
      </Routes>
      {/* Floating AI Assistant shown globally */}
      <AIAssistant />
    </Router>
  );
}

export default App;
