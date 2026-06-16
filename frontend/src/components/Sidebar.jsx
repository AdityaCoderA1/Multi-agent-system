import React from 'react';
import { History, Trash2, Download } from 'lucide-react';

const Sidebar = ({ history, onSelectHistory, onClearHistory, onExportPdf }) => {
  return (
    <div className="w-64 bg-bgPrimary border-r border-gray-800 h-[calc(100vh-73px)] hidden md:flex flex-col sticky top-[73px]">
      <div className="p-4 border-b border-gray-800 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-300 flex items-center gap-2">
          <History className="w-4 h-4" /> Recent Searches
        </h2>
        {history.length > 0 && (
          <button onClick={onClearHistory} className="text-gray-500 hover:text-red-400 transition-colors" title="Clear History">
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
        {history.length === 0 ? (
          <div className="text-xs text-gray-500 text-center mt-6">
            No recent searches.
          </div>
        ) : (
          <ul className="space-y-1">
            {history.map((item, index) => (
              <li key={index}>
                <button
                  onClick={() => onSelectHistory(item)}
                  className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-card hover:text-white rounded-md transition-colors truncate"
                >
                  {item.topic}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="p-4 border-t border-gray-800">
        <button
          onClick={onExportPdf}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-card hover:bg-gray-700 text-sm text-gray-200 rounded-lg transition-colors border border-gray-700"
        >
          <Download className="w-4 h-4" />
          Export PDF
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
