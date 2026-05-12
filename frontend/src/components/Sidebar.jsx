import React, { useState } from 'react';
import { Shield, Upload, FileText, Database, Settings, ChevronLeft, ChevronRight, HardDrive } from 'lucide-react';
import axios from 'axios';

const Sidebar = ({ isOpen, toggle }) => {
  const [uploading, setUploading] = useState(false);
  const [files, setFiles] = useState([]);

  const handleFileUpload = async (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (selectedFiles.length === 0) return;

    setUploading(true);
    const formData = new FormData();
    selectedFiles.forEach(file => formData.append('files', file));

    try {
      await axios.post('http://localhost:8000/api/upload', formData);
      setFiles([...files, ...selectedFiles.map(f => f.name)]);
      alert('Files uploaded and indexed successfully!');
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed. Is the backend running?');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={`${isOpen ? 'w-80' : 'w-20'} transition-all duration-300 border-r border-cyber-border bg-cyber-card/50 backdrop-blur-xl flex flex-col relative`}>
      <div className="p-6 flex items-center gap-3">
        <Shield className="text-cyber-accent w-8 h-8" />
        {isOpen && <span className="font-bold text-lg tracking-tight">INTEL-OPS</span>}
      </div>

      <div className="px-4 flex-1 flex flex-col gap-6">
        <div>
          {isOpen && <p className="text-[10px] font-bold text-cyber-muted uppercase tracking-[0.2em] mb-4 px-2">Data Ingestion</p>}
          <label className={`flex items-center gap-3 p-3 rounded-lg border border-dashed border-cyber-border hover:border-cyber-accent hover:bg-cyber-accent/5 cursor-pointer transition-all ${!isOpen && 'justify-center'}`}>
            <Upload className="w-5 h-5 text-cyber-accent" />
            {isOpen && (
              <div className="flex flex-col">
                <span className="text-sm font-medium">Upload Intel</span>
                <span className="text-[10px] text-cyber-muted">PDF, Reports, CVEs</span>
              </div>
            )}
            <input type="file" multiple className="hidden" onChange={handleFileUpload} disabled={uploading} />
          </label>
        </div>

        <div className="flex-1 overflow-y-auto">
          {isOpen && <p className="text-[10px] font-bold text-cyber-muted uppercase tracking-[0.2em] mb-4 px-2">Knowledge Base</p>}
          <div className="space-y-2">
            {files.map((file, idx) => (
              <div key={idx} className={`flex items-center gap-3 p-2 rounded-md bg-cyber-bg/50 border border-cyber-border/50 text-xs ${!isOpen && 'justify-center'}`}>
                <FileText className="w-4 h-4 text-cyber-muted" />
                {isOpen && <span className="truncate">{file}</span>}
              </div>
            ))}
            {files.length === 0 && isOpen && (
              <p className="text-xs text-cyber-muted italic px-2">No documents indexed yet.</p>
            )}
          </div>
        </div>
      </div>

      <div className="p-4 mt-auto border-t border-cyber-border">
        <div className={`flex flex-col gap-2 ${!isOpen && 'items-center'}`}>
          <div className="flex items-center gap-3 p-2 text-cyber-muted hover:text-cyber-accent cursor-pointer">
            <Database className="w-5 h-5" />
            {isOpen && <span className="text-sm">FAISS Index</span>}
          </div>
          <div className="flex items-center gap-3 p-2 text-cyber-muted hover:text-cyber-accent cursor-pointer">
            <Settings className="w-5 h-5" />
            {isOpen && <span className="text-sm">Settings</span>}
          </div>
        </div>
      </div>

      <button 
        onClick={toggle}
        className="absolute -right-3 top-20 w-6 h-6 bg-cyber-accent text-cyber-bg rounded-full flex items-center justify-center border border-cyber-bg shadow-lg shadow-cyber-accent/20 z-50"
      >
        {isOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>
    </div>
  );
};

export default Sidebar;
