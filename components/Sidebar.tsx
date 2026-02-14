
import React, { useRef, useState } from 'react';
import { FileText, Upload, Plus, Loader2, X, AlertCircle, CheckCircle2, Moon, Sun } from 'lucide-react';
import { UploadedDocument, Theme } from '../types';

interface SidebarProps {
  documents: UploadedDocument[];
  onFileUpload: (file: File) => void;
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  activeDocumentId: string | null;
  onSelectDocument: (id: string) => void;
  theme: Theme;
  toggleTheme: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  documents, 
  onFileUpload, 
  isSidebarOpen, 
  setSidebarOpen,
  activeDocumentId,
  onSelectDocument,
  theme,
  toggleTheme
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileUpload(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileUpload(e.dataTransfer.files[0]);
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 transform transition-transform duration-300 ease-in-out
      ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      md:relative md:translate-x-0 flex flex-col
    `}>
      <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="bg-indigo-600 p-1.5 rounded-lg shadow-sm">
            <FileText className="text-white w-5 h-5" />
          </div>
          <h1 className="text-lg font-bold tracking-tight text-slate-800 dark:text-slate-100">NotebookAI</h1>
        </div>
        <button 
          onClick={() => setSidebarOpen(false)}
          className="md:hidden text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4 flex-1 overflow-y-auto space-y-6">
        {/* Upload Area */}
        <div 
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            border-2 border-dashed rounded-xl p-4 text-center transition-all duration-200
            ${isDragging 
              ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/10' 
              : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-800 hover:bg-slate-50 dark:hover:bg-slate-900/40'}
          `}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="application/pdf"
          />
          <div className="flex flex-col items-center">
            <Upload className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mb-2" />
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Add PDF Source</p>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="mt-3 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold rounded-lg transition-colors flex items-center"
            >
              <Plus className="w-3 h-3 mr-1" />
              Upload
            </button>
          </div>
        </div>

        {/* Document List */}
        <div>
          <h2 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3 px-2">
            Sources ({documents.length})
          </h2>
          <div className="space-y-1.5">
            {documents.length === 0 ? (
              <div className="text-center py-6 px-4">
                <p className="text-[11px] text-slate-400 dark:text-slate-600 italic leading-relaxed">Your uploaded sources will appear here for side-by-side viewing.</p>
              </div>
            ) : (
              documents.map((doc) => (
                <button 
                  key={doc.id}
                  onClick={() => onSelectDocument(doc.id)}
                  className={`
                    w-full flex items-center p-2.5 rounded-lg border text-left transition-all
                    ${activeDocumentId === doc.id 
                      ? 'border-indigo-200 bg-indigo-50 dark:border-indigo-900/50 dark:bg-indigo-950/30' 
                      : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-900'}
                  `}
                >
                  <div className={`p-1.5 rounded mr-3 ${doc.status === 'error' ? 'bg-red-50 dark:bg-red-950/20' : 'bg-slate-100 dark:bg-slate-800'}`}>
                    <FileText className={`w-3.5 h-3.5 ${doc.status === 'error' ? 'text-red-500' : 'text-slate-500 dark:text-slate-400'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-medium truncate ${activeDocumentId === doc.id ? 'text-indigo-700 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'}`}>
                      {doc.name}
                    </p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500">{formatSize(doc.size)}</p>
                  </div>
                  <div className="ml-2">
                    {doc.status === 'uploading' && <Loader2 className="w-3 h-3 text-indigo-500 animate-spin" />}
                    {doc.status === 'ready' && activeDocumentId === doc.id && <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>}
                    {doc.status === 'error' && <AlertCircle className="w-3 h-3 text-red-500" />}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex flex-col space-y-4">
        <button 
          onClick={toggleTheme}
          className="flex items-center space-x-3 w-full p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors group"
        >
          <div className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded group-hover:bg-white dark:group-hover:bg-slate-700 transition-colors">
            {theme === 'light' ? <Moon className="w-4 h-4 text-slate-600" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </div>
          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </span>
        </button>

        <div className="flex items-center px-2">
          <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center text-xs font-bold text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-900">
            JD
          </div>
          <div className="ml-3">
            <p className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-none">John Doe</p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">Premium Workspace</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
