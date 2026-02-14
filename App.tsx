
import React, { useState, useCallback, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatArea } from './components/ChatArea';
import { PDFViewer } from './components/PDFViewer';
import { Message, UploadedDocument, Theme } from './types';
import { uploadFile, queryAssistant } from './services/api';

const App: React.FC = () => {
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isAsking, setIsAsking] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [activeDocumentId, setActiveDocumentId] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(true);
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as Theme) || 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }, []);

  const handleFileUpload = useCallback(async (file: File) => {
    const localUrl = URL.createObjectURL(file);
    const newDocId = Math.random().toString(36).substring(7);
    const newDoc: UploadedDocument = {
      id: newDocId,
      name: file.name,
      size: file.size,
      status: 'uploading',
      url: localUrl
    };

    setDocuments(prev => [newDoc, ...prev]);
    setActiveDocumentId(newDocId);

    try {
      await uploadFile(file);
      setDocuments(prev => prev.map(d => 
        d.id === newDoc.id ? { ...d, status: 'ready' as const } : d
      ));
    } catch (error) {
      console.error('File upload failed:', error);
      setDocuments(prev => prev.map(d => 
        d.id === newDoc.id ? { ...d, status: 'error' as const, errorMessage: 'Upload failed' } : d
      ));
      alert(`Error uploading ${file.name}. Is the backend running?`);
    }
  }, []);

  const handleSendMessage = async (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsAsking(true);

    try {
      const response = await queryAssistant(text);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Query failed:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm sorry, I'm having trouble connecting to the research server. Please ensure the backend is active.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsAsking(false);
    }
  };

  const activeDocument = documents.find(d => d.id === activeDocumentId) || null;

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 transition-colors overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar 
        documents={documents} 
        onFileUpload={handleFileUpload} 
        isSidebarOpen={isSidebarOpen}
        setSidebarOpen={setSidebarOpen}
        activeDocumentId={activeDocumentId}
        onSelectDocument={setActiveDocumentId}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      
      <div className="flex-1 flex overflow-hidden">
        {showPreview && (
          <div className="hidden lg:flex lg:w-1/2 h-full">
            <PDFViewer document={activeDocument} />
          </div>
        )}
        
        <div className={`flex-1 flex flex-col h-full ${showPreview ? 'lg:w-1/2' : 'w-full'}`}>
          <ChatArea 
            messages={messages} 
            onSendMessage={handleSendMessage} 
            isAsking={isAsking}
            setSidebarOpen={setSidebarOpen}
            showPreview={showPreview}
            onTogglePreview={() => setShowPreview(!showPreview)}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
