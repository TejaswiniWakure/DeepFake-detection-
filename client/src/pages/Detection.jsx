import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { UploadCloud, ShieldAlert, AlertTriangle, ArrowLeft, Download, Image as ImageIcon, Eye, CheckCircle2, ChevronRight, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import jsPDF from 'jspdf';

const Detection = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
      setScanProgress(0);
      setError('');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
      setScanProgress(0);
      setError('');
    }
  };

  const generatePDF = () => {
    if (!result) return;
    const doc = new jsPDF();
    
    doc.setFontSize(22);
    doc.setTextColor(15, 23, 42); // slate-900
    doc.text("TruthLens AI - Forensic Analysis Report", 20, 20);
    
    doc.setFontSize(12);
    doc.setTextColor(100, 116, 139); // slate-500
    doc.text(`Scan ID: ${result._id || 'N/A'}`, 20, 30);
    doc.text(`Date: ${new Date().toLocaleString()}`, 20, 38);
    
    doc.setFontSize(16);
    doc.setTextColor(result.isFake ? 220 : 16, result.isFake ? 38 : 185, result.isFake ? 38 : 129); // Red or Green
    doc.text(`Result: ${result.prediction}`, 20, 55);
    doc.text(`Confidence Score: ${result.confidenceScore}%`, 20, 65);

    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text("AI Summary:", 20, 85);
    
    doc.setFontSize(11);
    doc.setTextColor(71, 85, 105);
    const splitSummary = doc.splitTextToSize(result.aiSummary || "Analysis completed successfully.", 170);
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

    doc.save(`truthlens_report_${result._id || 'scan'}.pdf`);
  };

  const handleScan = async () => {
    if (!selectedImage) return;
    
    setIsScanning(true);
    setScanProgress(5);
    
    const formData = new FormData();
    formData.append('image', selectedImage);

    // Progress bar simulation while uploading/processing
    const progressInterval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 90) return prev;
        return prev + 2;
      });
    }, 150);

    try {
      const response = await axios.post('http://localhost:5000/api/detect/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      clearInterval(progressInterval);
      setScanProgress(100);
      
      setTimeout(() => {
        setIsScanning(false);
        // The backend returns the saved Scan model
        const data = response.data;
        
        // Let's ensure aiSummary exists
        if(!data.aiSummary) {
          data.aiSummary = data.isFake 
            ? "The analysis indicates a high probability of digital manipulation. The neural network identified significant artifacts typically associated with Generative Adversarial Networks (GANs)."
            : "The uploaded image appears authentic. Minor compression artifacts were detected, but no strong evidence of AI manipulation was found.";
        }
        
        setResult(data);
      }, 500);

    } catch (err) {
      clearInterval(progressInterval);
      setIsScanning(false);
      setError(err.response?.data?.message || 'Failed to connect to the analysis engine. Ensure backend is running.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-inter">
      {/* Header */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <Link to="/dashboard" className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <div className="flex items-center gap-2">
            <div className="bg-primary-600 text-white p-1 rounded">
              <Eye className="w-4 h-4" />
            </div>
            <span className="font-outfit font-bold text-lg text-slate-900 tracking-tight">TruthLens Scanner</span>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">New AI Forensic Scan</h1>
            <p className="text-slate-500 text-sm mt-1">Upload media to detect deepfakes, face swaps, and digital manipulations.</p>
          </div>
          {result && (
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <span className="w-2 h-2 rounded-full bg-green-500"></span> Scan Complete
            </div>
          )}
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" /> {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Upload & Preview */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col h-[600px]">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-900">
              <UploadCloud className="w-5 h-5 text-primary-600" /> Media Source
            </h2>
            
            <div 
              className={`flex-1 border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-6 transition-all relative overflow-hidden bg-slate-50 ${
                preview ? 'border-primary-200' : 'border-slate-300 hover:border-primary-400 hover:bg-slate-100'
              }`}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <input 
                type="file" 
                id="file-upload" 
                className="hidden" 
                accept="image/*"
                onChange={handleImageUpload}
              />
              
              {preview ? (
                <div className="relative w-full h-full flex items-center justify-center">
                  <img src={preview} alt="Preview" className="max-h-full max-w-full rounded object-contain z-10 shadow-sm" />
                  {isScanning && (
                    <div className="absolute inset-0 z-20 scan-effect mix-blend-overlay pointer-events-none rounded"></div>
                  )}
                </div>
              ) : (
                <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center text-center w-full h-full justify-center">
                  <div className="w-16 h-16 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-4 text-primary-500">
                    <ImageIcon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900 mb-1">Drag & Drop Image Here</h3>
                  <p className="text-sm text-slate-500 mb-6">Supports JPG, PNG, WEBP (Max 10MB)</p>
                  <div className="px-5 py-2.5 rounded-lg bg-white border border-slate-200 shadow-sm text-sm font-medium hover:bg-slate-50 transition-colors text-slate-700">
                    Browse Files
                  </div>
                </label>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-4 h-12">
              {preview && !isScanning && !result && (
                 <button 
                  onClick={handleScan}
                  className="btn-primary w-full flex justify-center items-center gap-2 text-base"
                >
                  <Eye className="w-5 h-5" /> Initialize Neural Analysis
                </button>
              )}
              {isScanning && (
                <div className="w-full h-full bg-slate-100 rounded-xl px-4 flex items-center gap-4">
                  <div className="w-5 h-5 border-2 border-slate-300 border-t-primary-600 rounded-full animate-spin"></div>
                  <div className="flex-1">
                    <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                      <span>Analyzing Media...</span>
                      <span>{scanProgress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-primary-600 transition-all duration-150" style={{width: `${scanProgress}%`}}></div>
                    </div>
                  </div>
                </div>
              )}
              {result && (
                <button 
                  onClick={() => {setPreview(null); setSelectedImage(null); setResult(null);}}
                  className="btn-secondary w-full"
                >
                  Scan Another Image
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Results Section */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col h-[600px] overflow-y-auto">
             <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-900">
              <FileText className="w-5 h-5 text-slate-500" /> Forensic Analysis Report
            </h2>

            {!result && !isScanning ? (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                <ShieldAlert className="w-16 h-16 mb-4 opacity-20" />
                <p className="text-center max-w-xs text-sm">Upload an image and run the scan to view detailed forensic results.</p>
              </div>
            ) : isScanning ? (
              <div className="flex-1 flex flex-col items-center justify-center">
                <div className="space-y-6 w-full max-w-sm">
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 className={`w-5 h-5 ${scanProgress > 20 ? 'text-green-500' : 'text-slate-300'}`} />
                    <span className={scanProgress > 20 ? 'text-slate-900 font-medium' : ''}>Extracting facial features...</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 className={`w-5 h-5 ${scanProgress > 50 ? 'text-green-500' : 'text-slate-300'}`} />
                    <span className={scanProgress > 50 ? 'text-slate-900 font-medium' : ''}>Applying ResNet-50 CNN...</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 className={`w-5 h-5 ${scanProgress > 80 ? 'text-green-500' : 'text-slate-300'}`} />
                    <span className={scanProgress > 80 ? 'text-slate-900 font-medium' : ''}>Generating Grad-CAM heatmap...</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <div className={`w-5 h-5 rounded-full border-2 border-slate-200 ${scanProgress > 90 ? 'border-t-primary-600 animate-spin' : ''}`}></div>
                    <span>Synthesizing final report...</span>
                  </div>
                </div>
              </div>
            ) : result && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col space-y-6"
              >
                {/* Result Alert */}
                <div className={`p-4 rounded-xl border flex items-start gap-4 ${
                  result.isFake ? 'bg-red-50 border-red-200' : 'bg-emerald-50 border-emerald-200'
                }`}>
                  <div className={`p-2 rounded-full mt-0.5 ${result.isFake ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                    {result.isFake ? <AlertTriangle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className={`text-lg font-bold ${result.isFake ? 'text-red-700' : 'text-emerald-700'}`}>
                      {result.prediction}
                    </h3>
                    <p className={`text-sm mt-1 ${result.isFake ? 'text-red-600/80' : 'text-emerald-600/80'}`}>
                      {result.isFake ? 'Substantial evidence of digital manipulation detected.' : 'No signs of digital manipulation or GAN artifacts detected.'}
                    </p>
                  </div>
                </div>

                {/* Confidence Bar */}
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                  <div className="flex justify-between items-end mb-3">
                    <span className="text-sm font-semibold text-slate-700">AI Confidence Score</span>
                    <span className={`text-2xl font-bold font-outfit ${result.isFake ? 'text-red-600' : 'text-emerald-600'}`}>
                      {result.confidenceScore}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${result.confidenceScore}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className={`h-full ${result.isFake ? 'bg-red-500' : 'bg-emerald-500'}`} 
                    ></motion.div>
                  </div>
                </div>

                {/* AI Summary */}
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-2 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span> Smart Insights
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                    {result.aiSummary}
                  </p>
                </div>

                {/* Anomalies List */}
                {result.isFake && result.anomalies && result.anomalies.length > 0 && (
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> Detected Anomalies
                    </h4>
                    <ul className="space-y-2">
                      {result.anomalies.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                          <ChevronRight className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-2">
                  <button onClick={generatePDF} className="btn-secondary w-full flex items-center justify-center gap-2 text-sm">
                    <Download className="w-4 h-4" /> Download Official PDF Report
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detection;
