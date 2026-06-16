import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Copy, CheckCircle2, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';

const ResultSection = ({ title, content, isMarkdown = false, wordCount, readTime }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    let textToCopy = typeof content === 'object' ? JSON.stringify(content, null, 2) : content;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div className="bg-card border border-gray-800 rounded-xl overflow-hidden mb-6 shadow-lg">
      <div 
        className="px-6 py-4 flex items-center justify-between cursor-pointer hover:bg-gray-800/50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          {(wordCount || readTime) && (
            <div className="flex items-center gap-3 text-xs text-gray-400 bg-gray-900 px-3 py-1 rounded-full">
              {wordCount && <span>{wordCount} words</span>}
              {readTime && <span>{readTime} min read</span>}
            </div>
          )}
        </div>
        <div className="flex items-center gap-3">
          {isOpen ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-800"
          >
            <div className="p-4 bg-[#0a0f1c] flex justify-end gap-2 border-b border-gray-800">
              {isMarkdown && (
                <button
                  onClick={handleDownloadPdf}
                  className="flex items-center gap-2 px-3 py-1.5 text-xs text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors"
                >
                  <Download className="w-4 h-4" /> Download PDF
                </button>
              )}
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-3 py-1.5 text-xs text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div className="p-6 text-gray-300 text-sm overflow-x-auto max-h-[500px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700">
              {isMarkdown ? (
                <div className="prose prose-invert max-w-none">
                  <ReactMarkdown>{content}</ReactMarkdown>
                </div>
              ) : (
                <pre className="whitespace-pre-wrap font-mono text-xs">
                  {typeof content === 'object' ? JSON.stringify(content, null, 2) : content}
                </pre>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ResultSection;
