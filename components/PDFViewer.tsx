
import React from 'react';
import { FileText, EyeOff } from 'lucide-react';
import { UploadedDocument } from '../types';

interface PDFViewerProps {
  document: UploadedDocument | null;
}

export const PDFViewer: React.FC<PDFViewerProps> = ({ document }) => {
  if (!document) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-colors">
        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
          <EyeOff className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">No source selected</h3>
        <p className="text-sm text-slate-500 dark:text-slate-500 max-w-xs text-center mt-2">
          Select a document from the sidebar to view its content side-by-side with the chat.
        </p>
      </div>
    );
  }

  if (document.status === 'uploading') {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-colors">
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Preparing preview...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 transition-colors">
      <div className="h-12 flex items-center px-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
        <FileText className="w-4 h-4 text-indigo-500 mr-2" />
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{document.name}</span>
      </div>
      <div className="flex-1 w-full h-full overflow-hidden">
        {document.url ? (
          <iframe 
            src={`${document.url}#toolbar=0&navpanes=0`} 
            className="w-full h-full border-none"
            title="PDF Preview"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
             <AlertCircle className="w-12 h-12 text-amber-500 mb-4" />
             <p className="text-slate-600 dark:text-slate-400">Preview not available for this file type or session.</p>
          </div>
        )}
      </div>
    </div>
  );
};

import { AlertCircle } from 'lucide-react';
