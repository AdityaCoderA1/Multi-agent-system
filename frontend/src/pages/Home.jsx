import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import ResearchForm from '../components/ResearchForm';
import LoadingTimeline from '../components/LoadingTimeline';
import ResultSection from '../components/ResultSection';
import { runResearch } from '../services/api';

const Home = () => {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeAgent, setActiveAgent] = useState(-1);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const saved = localStorage.getItem('research_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const saveHistory = (newHistory) => {
    setHistory(newHistory);
    localStorage.setItem('research_history', JSON.stringify(newHistory));
  };

  const handleSearch = async (topic) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    setActiveAgent(0); // Search Agent

    // Simulate agent progress visually
    const interval = setInterval(() => {
      setActiveAgent(prev => {
        if (prev >= 3) {
          clearInterval(interval);
          return 3;
        }
        return prev + 1;
      });
    }, 15000); // Progress to next agent every 15 seconds (matching backend delays)

    try {
      const data = await runResearch(topic);
      clearInterval(interval);
      setActiveAgent(4); // All done
      setResult(data);
      
      const newEntry = { topic, date: new Date().toISOString(), data };
      const newHistory = [newEntry, ...history.filter(h => h.topic !== topic)].slice(0, 10);
      saveHistory(newHistory);
      
    } catch (err) {
      clearInterval(interval);
      let errorMsg = "Backend Error: ";
      if (err.response && err.response.data) {
        errorMsg += JSON.stringify(err.response.data);
      } else {
        errorMsg += err.message;
      }
      setError(errorMsg + " (Check backend terminal logs for full Python traceback)");
      setActiveAgent(-1);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistory = (item) => {
    setResult(item.data);
    setActiveAgent(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearHistory = () => {
    saveHistory([]);
    setResult(null);
  };

  const handleExportPdf = () => {
    if (!result) return alert("No result to export!");
    window.print();
  };

  const calculateWordCount = (text) => {
    if (!text) return 0;
    const str = typeof text === 'string' ? text : JSON.stringify(text);
    return str.trim().split(/\s+/).length;
  };

  const calculateReadTime = (words) => {
    return Math.ceil(words / 200);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      
      <div className="flex flex-1">
        <Sidebar 
          history={history} 
          onSelectHistory={handleSelectHistory}
          onClearHistory={handleClearHistory}
          onExportPdf={handleExportPdf}
        />
        
        <main className="flex-1 p-6 lg:p-12 overflow-x-hidden">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12 mt-8"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-accent to-success mb-4">
              Multi-Agent Research Assistant
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Search Agent → Reader Agent → Writer Agent → Critic Agent
            </p>
          </motion.div>

          <ResearchForm onSearch={handleSearch} isLoading={isLoading} />

          <AnimatePresence mode="wait">
            {isLoading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-12 overflow-hidden"
              >
                <LoadingTimeline activeAgent={activeAgent} />
              </motion.div>
            )}

            {error && (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-8 p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200 text-center max-w-3xl mx-auto"
              >
                {error}
              </motion.div>
            )}

            {result && !isLoading && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mt-16 max-w-5xl mx-auto printable-area"
              >
                <ResultSection 
                  title="1. Search Results" 
                  content={result.search_result} 
                  isMarkdown={true}
                />
                
                <ResultSection 
                  title="2. Scraped Content" 
                  content={result.scraped_content} 
                  isMarkdown={true}
                />
                
                <ResultSection 
                  title="3. Research Report" 
                  content={result.report} 
                  isMarkdown={true}
                  wordCount={calculateWordCount(result.report)}
                  readTime={calculateReadTime(calculateWordCount(result.report))}
                />
                
                <ResultSection 
                  title="4. Critic Feedback" 
                  content={result.critic_feedback} 
                  isMarkdown={true}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default Home;
