import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { History, ArrowLeft, Download, FileText, CheckCircle2, AlertTriangle } from 'lucide-react';
import jsPDF from 'jspdf';

const Reports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchScans = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/detect/scans');
        setReports(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchScans();
  }, []);

  const downloadReport = (result) => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.setTextColor(15, 23, 42); 
    doc.text("TruthLens AI - Forensic Analysis Report", 20, 20);
    
    doc.setFontSize(12);
    doc.setTextColor(100, 116, 139); 
    doc.text(`Scan ID: ${result._id}`, 20, 30);
    doc.text(`Date: ${new Date(result.createdAt).toLocaleString()}`, 20, 38);
    
    doc.setFontSize(16);
    doc.setTextColor(result.isFake ? 220 : 16, result.isFake ? 38 : 185, result.isFake ? 38 : 129); 
    doc.text(`Result: ${result.prediction}`, 20, 55);
    doc.text(`Confidence Score: ${result.confidenceScore}%`, 20, 65);

    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text("AI Summary:", 20, 85);
    
    doc.setFontSize(11);
    doc.setTextColor(71, 85, 105);
    const splitSummary = doc.splitTextToSize(result.aiSummary || "Analysis completed successfully. No extreme anomalies detected.", 170);
    doc.text(splitSummary, 20, 95);

    if (result.anomalies && result.anomalies.length > 0) {
      doc.setFontSize(14);
      doc.setTextColor(15, 23, 42);
      doc.text("Detected Anomalies:", 20, 130);
      doc.setFontSize(11);
      doc.setTextColor(220, 38, 38);
      result.anomalies.forEach((anomaly, idx) => {
        doc.text(`- ${anomaly}`, 20, 140 + (idx * 8));
      });
    }

    doc.save(`truthlens_report_${result._id.slice(-6)}.pdf`);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-inter">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="text-slate-500 hover:text-slate-900">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <History className="w-6 h-6 text-slate-500" /> Forensic Reports
            </h1>
          </div>
          <div className="text-sm font-medium text-slate-500 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
            Total Generated: {reports.length}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
           <div className="p-6 border-b border-slate-200 bg-slate-50/50 flex justify-between items-center">
             <h2 className="font-semibold text-slate-900">Archived Reports Library</h2>
           </div>
           
           {loading ? (
             <div className="p-12 text-center text-slate-400">Loading reports...</div>
           ) : reports.length === 0 ? (
             <div className="p-12 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <FileText className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">No generated reports yet</h3>
                <p className="text-slate-500 text-sm max-w-sm mb-6">Complete an AI scan to populate this archive.</p>
                <Link to="/detect" className="btn-primary">Start a Scan</Link>
             </div>
           ) : (
             <div className="divide-y divide-slate-100">
                {reports.map((report) => (
                  <div key={report._id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                       <div className={`p-3 rounded-xl ${report.isFake ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                         {report.isFake ? <AlertTriangle className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
                       </div>
                       <div>
                         <h4 className="font-semibold text-slate-900">Scan ID: {report._id.slice(-8).toUpperCase()}</h4>
                         <p className="text-sm text-slate-500">{new Date(report.createdAt).toLocaleString()} • {report.prediction}</p>
                       </div>
                    </div>
                    <button onClick={() => downloadReport(report)} className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg text-sm font-medium text-slate-700 shadow-sm flex items-center gap-2 transition-colors">
                      <Download className="w-4 h-4" /> PDF
                    </button>
                  </div>
                ))}
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
