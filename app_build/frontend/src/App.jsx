import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, BookOpen, BrainCircuit, Mic, Settings, User, FileText, Zap } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('upload');
  const [isRecording, setIsRecording] = useState(false);

  const tabs = [
    { id: 'upload', icon: UploadCloud, label: 'Upload Materials' },
    { id: 'study', icon: BookOpen, label: 'Study Notes' },
    { id: 'quiz', icon: BrainCircuit, label: 'AI Quizzes' },
    { id: 'tutor', icon: Mic, label: 'Voice Tutor' },
  ];

  const handleMicToggle = () => {
    setIsRecording(!isRecording);
  };

  return (
    <div className="min-h-screen text-white font-sans flex overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-20 md:w-64 border-r border-navy-800 glassmorphism flex flex-col justify-between py-8"
      >
        <div>
          <div className="flex items-center justify-center md:justify-start px-0 md:px-6 mb-12">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-amber-400 flex items-center justify-center shadow-lg shadow-violet-900/50">
              <Zap className="text-white w-6 h-6" />
            </div>
            <span className="hidden md:block ml-3 font-bold text-xl text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-amber-200">
              StudyMate AI
            </span>
          </div>
          
          <nav className="flex flex-col gap-2 px-2 md:px-4">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-4 py-3 rounded-xl transition-all duration-300 group ${
                    isActive 
                      ? 'bg-violet-600/20 text-violet-400 border border-violet-500/30 shadow-[0_0_15px_rgba(139,92,246,0.15)]' 
                      : 'text-gray-400 hover:text-white hover:bg-navy-800'
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isActive ? 'text-violet-400' : 'text-gray-400 group-hover:text-amber-300'} transition-colors`} />
                  <span className="hidden md:block ml-3 font-medium">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
        
        <div className="px-2 md:px-4 flex flex-col gap-2">
           <button className="flex items-center px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-navy-800 transition-colors">
              <Settings className="w-6 h-6" />
              <span className="hidden md:block ml-3 font-medium">Settings</span>
           </button>
           <button className="flex items-center px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-navy-800 transition-colors">
              <User className="w-6 h-6" />
              <span className="hidden md:block ml-3 font-medium">Profile (Free)</span>
           </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto relative">
        <header className="flex justify-between items-center mb-12">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              Hello, <span className="text-gradient">Student!</span>
            </h1>
            <p className="text-gray-400 mt-1">Ready to ace your next exam?</p>
          </motion.div>
          <div className="px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-sm font-semibold shadow-[0_0_15px_rgba(245,158,11,0.1)] hover:bg-amber-500/20 transition-colors cursor-pointer">
            Upgrade to Premium
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto"
            >
              <div className="glass-card rounded-3xl p-8 md:p-12 flex flex-col items-center justify-center text-center border-dashed border-2 border-violet-500/30 hover:border-violet-400/50 transition-colors cursor-pointer group">
                <div className="w-20 h-20 rounded-full bg-violet-900/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                  <UploadCloud className="w-10 h-10 text-violet-400" />
                </div>
                <h2 className="text-2xl font-semibold mb-2">Upload your study materials</h2>
                <p className="text-gray-400 mb-8 max-w-md leading-relaxed">
                  Drop your PDF, PPT, DOCX, or images here. We'll extract the text, explain it simply, and generate quizzes and flashcards.
                </p>
                <button className="bg-gradient-to-r from-violet-600 to-violet-500 hover:from-violet-500 hover:to-violet-400 text-white px-8 py-3 rounded-full font-medium shadow-lg shadow-violet-600/25 transition-all transform hover:-translate-y-0.5">
                  Browse Files
                </button>
                <div className="flex gap-6 mt-8 text-sm text-gray-500">
                  <span className="flex items-center gap-2"><FileText className="w-4 h-4"/> PDFs</span>
                  <span className="flex items-center gap-2"><FileText className="w-4 h-4"/> PPTx</span>
                  <span className="flex items-center gap-2"><FileText className="w-4 h-4"/> Images</span>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'tutor' && (
            <motion.div
              key="tutor"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="max-w-3xl mx-auto flex flex-col items-center justify-center h-[60vh]"
            >
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold mb-4 text-gradient">AI Voice Tutor</h2>
                <p className="text-gray-400 text-lg">Practice your speaking or ask questions in Bahasa Indonesia or English.</p>
              </div>
              
              <div className="relative">
                {isRecording && (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 bg-amber-500 rounded-full blur-xl z-0"
                  />
                )}
                <button 
                  onClick={handleMicToggle}
                  className={`relative z-10 w-36 h-36 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl ${
                    isRecording 
                      ? 'bg-amber-500 shadow-amber-500/50 scale-105' 
                      : 'bg-navy-800 border border-violet-500/30 hover:border-violet-500/60 shadow-violet-900/30 hover:scale-105'
                  }`}
                >
                  <Mic className={`w-14 h-14 ${isRecording ? 'text-white' : 'text-violet-400'}`} />
                </button>
              </div>
              
              <p className="mt-12 text-xl font-medium text-gray-300 tracking-wide">
                {isRecording ? "Listening carefully..." : "Tap to start speaking"}
              </p>
            </motion.div>
          )}

          {(activeTab === 'study' || activeTab === 'quiz') && (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-32 flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-2xl bg-navy-800/50 border border-navy-700 flex items-center justify-center mb-6 shadow-inner">
                {activeTab === 'study' ? <BookOpen className="w-10 h-10 text-gray-500" /> : <BrainCircuit className="w-10 h-10 text-gray-500" />}
              </div>
              <h2 className="text-2xl font-medium text-gray-300 mb-2">No {activeTab === 'study' ? 'notes' : 'quizzes'} generated yet.</h2>
              <p className="text-gray-500">Upload your study materials first to get started.</p>
              <button 
                onClick={() => setActiveTab('upload')}
                className="mt-8 px-6 py-2 rounded-full border border-violet-500/30 text-violet-400 hover:bg-violet-500/10 transition-colors"
              >
                Go to Upload
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
