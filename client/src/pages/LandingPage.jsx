import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Shield, Activity, Fingerprint, Lock, Server, ArrowRight, CheckCircle2, Bot, PlayCircle } from 'lucide-react';

const LandingPage = () => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-slate-300 font-inter selection:bg-primary-500/30 selection:text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#0A0F1C]/80 backdrop-blur-md border-b border-white/5 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-primary-500 to-accent-purple text-white p-2 rounded-xl shadow-lg shadow-primary-500/20 border border-white/10">
              <Eye className="w-5 h-5" />
            </div>
            <span className="font-outfit font-bold text-2xl text-white tracking-tight">TruthLens</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">How it Works</a>
            <Link to="/contact" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Support</Link>
          </div>
          
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors hidden sm:block">Sign in</Link>
            <Link to="/register" className="bg-white text-[#0A0F1C] hover:bg-slate-200 font-semibold rounded-xl text-sm px-5 py-2.5 transition-colors shadow-lg shadow-white/10">Get Started</Link>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <div className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
          {/* Background Gradients */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-50">
            <div className="absolute top-[-10%] left-[10%] w-[600px] h-[600px] rounded-full bg-primary-600/30 blur-[120px] mix-blend-screen"></div>
            <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] rounded-full bg-accent-purple/20 blur-[100px] mix-blend-screen"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg text-sm font-medium text-slate-200 mb-8">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-500"></span>
              </span>
              TruthLens Engine v2.0 is now live
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-outfit font-bold text-white tracking-tight mb-8 leading-[1.1] max-w-5xl mx-auto">
              The Enterprise Standard for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-accent-purple to-primary-600">Digital Forensics.</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Detect deepfakes, AI-generated images, and digital manipulations with military-grade precision. Protect your ecosystem from synthetic media threats.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/register" className="bg-white text-[#0A0F1C] hover:bg-slate-200 font-semibold rounded-xl text-lg px-8 py-4 w-full sm:w-auto transition-all shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]">Start Forensic Scan <ArrowRight className="w-5 h-5 ml-2 inline" /></Link>
              <Link to="/login" className="bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 font-semibold rounded-xl text-lg px-8 py-4 w-full sm:w-auto transition-all">Access Enterprise Dashboard</Link>
            </div>
            <p className="mt-6 text-sm text-slate-500 flex items-center justify-center gap-2">
              <Lock className="w-4 h-4" /> No credit card required. SOC2 Type II Compliant.
            </p>
          </div>
        </div>

        {/* How It Works Section with Demo Video Placeholder */}
        <div id="how-it-works" className="py-32 bg-[#060913] border-y border-white/5 scroll-mt-16 relative">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <div className="w-16 h-16 bg-primary-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-primary-500/20 backdrop-blur-md">
                <Bot className="w-8 h-8 text-primary-400" />
              </div>
              <h2 className="text-4xl md:text-5xl font-outfit font-bold text-white mb-6">How TruthLens Works</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                TruthLens is a professional cybersecurity platform designed to catch what the human eye misses. Our military-grade neural network processes media through a 4-stage forensic pipeline in under 800 milliseconds, ensuring your platform is completely protected against AI-generated misinformation.
              </p>
            </div>

            {/* Video / Demo Container */}
            <div className="max-w-5xl mx-auto bg-[#0A0F1C] rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative aspect-video mb-24 group ring-1 ring-white/5">
               <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1C] via-[#0A0F1C]/50 to-transparent z-10 flex items-end justify-start p-10 pointer-events-none">
                  <div>
                    <h3 className="text-white text-3xl font-bold mb-3 drop-shadow-lg">Live AI Detection Demo</h3>
                    <p className="text-slate-300">Watch our ResNet-50 model extract facial landmarks and flag GAN artifacts in real-time.</p>
                  </div>
               </div>
               {/* Actual Video Demo using YouTube Embed */}
               <div className="absolute inset-0 w-full h-full z-20 pointer-events-auto bg-slate-900">
                 <iframe 
                   className="w-full h-full object-cover"
                   src="https://www.youtube.com/embed/oxXpB9pSETo?rel=0&modestbranding=1" 
                   title="Deepfake Scanner Software Demo" 
                   frameBorder="0" 
                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                   allowFullScreen
                 ></iframe>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {[
                { step: "01", title: "Upload Media", desc: "Drag and drop images securely into our encrypted forensic pipeline." },
                { step: "02", title: "Preprocessing", desc: "Our engine standardizes lighting, extracts facial data, and reduces noise." },
                { step: "03", title: "CNN Analysis", desc: "ResNet-50 models scan for pixel anomalies and known GAN signatures." },
                { step: "04", title: "Heatmap Report", desc: "Receive a detailed Grad-CAM visual report highlighting specific threats." }
              ].map((item, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute -inset-4 bg-white/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    <div className="text-5xl font-outfit font-extrabold text-white/5 mb-6 group-hover:text-primary-500/20 transition-colors">{item.step}</div>
                    <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-base text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="py-32 bg-[#0A0F1C] scroll-mt-16 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900/20 via-[#0A0F1C] to-[#0A0F1C] pointer-events-none"></div>
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-outfit font-bold text-white mb-8 leading-tight">Unrivaled Forensic Capabilities</h2>
                <div className="space-y-10">
                  {[
                    { icon: Shield, title: "Deepfake Recognition", desc: "Identifies face swaps and deepfakes trained on major datasets including Celeb-DF and FaceForensics++." },
                    { icon: Fingerprint, title: "Pixel-Level Analytics", desc: "Detects invisible blending boundaries and inconsistencies in facial geometry." },
                    { icon: Lock, title: "Enterprise Security", desc: "SOC2 Type II certified. Your data is encrypted at rest and in transit. We never train models on your data." }
                  ].map((feature, idx) => (
                    <div key={idx} className="flex gap-6 group">
                      <div className="flex-shrink-0 w-14 h-14 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center text-primary-400 group-hover:bg-primary-500/20 group-hover:border-primary-500/30 transition-all shadow-lg backdrop-blur-sm">
                        <feature.icon className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                        <p className="text-slate-400 text-base leading-relaxed">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/20 to-accent-purple/20 rounded-[2rem] transform rotate-3 blur-sm"></div>
                <div className="bg-[#060913]/90 backdrop-blur-xl border border-white/10 p-10 rounded-[2rem] shadow-2xl relative z-10">
                  <div className="flex items-center justify-between mb-10 pb-8 border-b border-white/10">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-emerald-500/10 rounded-xl">
                        <Activity className="w-6 h-6 text-emerald-400" />
                      </div>
                      <span className="font-semibold text-white text-lg">System Status</span>
                    </div>
                    <span className="px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold rounded-full shadow-[0_0_15px_rgba(16,185,129,0.2)]">Operational</span>
                  </div>
                  
                  <div className="space-y-8">
                    <div>
                      <div className="flex justify-between text-base mb-3">
                        <span className="text-slate-400">Detection Accuracy</span>
                        <span className="font-bold text-white">99.8%</span>
                      </div>
                      <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-emerald-400 w-[99.8%] shadow-[0_0_10px_rgba(52,211,153,0.5)]"></div></div>
                    </div>
                    <div>
                      <div className="flex justify-between text-base mb-3">
                        <span className="text-slate-400">Average Processing Time</span>
                        <span className="font-bold text-white">0.4s</span>
                      </div>
                      <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-primary-500 w-[85%] shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div></div>
                    </div>
                    <div>
                      <div className="flex justify-between text-base mb-3">
                        <span className="text-slate-400">False Positive Rate</span>
                        <span className="font-bold text-white">0.02%</span>
                      </div>
                      <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-blue-400 w-[5%] shadow-[0_0_10px_rgba(96,165,250,0.5)]"></div></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-[#060913] border-t border-white/5 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="bg-white/5 p-2 rounded-lg border border-white/10">
                <Eye className="w-6 h-6 text-primary-400" />
              </div>
              <span className="font-outfit font-bold text-2xl text-white tracking-tight">TruthLens</span>
            </div>
            <div className="flex gap-6 text-sm text-slate-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Enterprise API</a>
            </div>
            <p className="text-sm text-slate-500">© 2026 TruthLens AI Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
