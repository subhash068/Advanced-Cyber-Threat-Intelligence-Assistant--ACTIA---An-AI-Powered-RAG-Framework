import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-cyber-bg text-cyber-text font-sans overflow-hidden bg-grid-pattern bg-[length:32px_32px]">
      <Sidebar isOpen={isSidebarOpen} toggle={() => setIsSidebarOpen(!isSidebarOpen)} />
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <header className="h-16 border-b border-cyber-border flex items-center px-6 glass-card rounded-none border-t-0 border-x-0">
          <h1 className="text-xl font-bold tracking-wider text-cyber-accent">
            CYBER <span className="text-cyber-text">THREAT RAG</span>
          </h1>
          <div className="ml-auto flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs text-green-500 font-mono">SYSTEM READY</span>
            </div>
          </div>
        </header>
        <ChatWindow />
      </main>
    </div>
  );
}

export default App;
