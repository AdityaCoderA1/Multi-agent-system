import React from 'react';
import { BrainCircuit } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="w-full bg-card/80 backdrop-blur-md border-b border-gray-800 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="bg-accent/20 p-2 rounded-lg">
          <BrainCircuit className="text-accent w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Multi-Agent System
        </h1>
      </div>
      
      <div className="flex items-center gap-4">
        <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
          Documentation
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
