import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

const ResearchForm = ({ onSearch, isLoading }) => {
  const [topic, setTopic] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (topic.trim() && !isLoading) {
      onSearch(topic);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-accent to-success rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
      <div className="relative flex items-center w-full h-16 rounded-2xl bg-card border border-gray-700 overflow-hidden shadow-2xl">
        <div className="pl-6 text-gray-400">
          <Search className="w-6 h-6" />
        </div>
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter a research topic..."
          disabled={isLoading}
          className="w-full h-full bg-transparent border-none outline-none text-white px-4 text-lg placeholder-gray-500 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={!topic.trim() || isLoading}
          className="h-full px-8 bg-accent hover:bg-blue-600 text-white font-semibold transition-colors disabled:bg-gray-700 disabled:text-gray-400 flex items-center justify-center min-w-[140px]"
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            'Research'
          )}
        </button>
      </div>
    </form>
  );
};

export default ResearchForm;
