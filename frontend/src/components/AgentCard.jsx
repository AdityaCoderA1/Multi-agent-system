import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, Circle } from 'lucide-react';

const AgentCard = ({ title, icon: Icon, status, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`relative p-5 rounded-xl border ${
        status === 'loading' ? 'border-accent bg-accent/10 shadow-[0_0_15px_rgba(59,130,246,0.3)]' :
        status === 'success' ? 'border-success/50 bg-success/5' :
        'border-gray-800 bg-card'
      } transition-all duration-500`}
    >
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-lg ${
          status === 'loading' ? 'bg-accent/20 text-accent' :
          status === 'success' ? 'bg-success/20 text-success' :
          'bg-gray-800 text-gray-400'
        }`}>
          <Icon className="w-6 h-6" />
        </div>
        
        <div className="flex-1">
          <h3 className={`font-semibold ${status !== 'idle' ? 'text-white' : 'text-gray-400'}`}>
            {title}
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            {status === 'loading' ? 'Processing...' : 
             status === 'success' ? 'Completed' : 'Waiting...'}
          </p>
        </div>
        
        <div className="ml-auto">
          {status === 'success' && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
              <CheckCircle2 className="w-6 h-6 text-success" />
            </motion.div>
          )}
          {status === 'loading' && (
            <Loader2 className="w-6 h-6 text-accent animate-spin" />
          )}
          {status === 'idle' && (
            <Circle className="w-6 h-6 text-gray-700" />
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default AgentCard;
