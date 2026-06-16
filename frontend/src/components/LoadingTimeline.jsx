import React from 'react';
import AgentCard from './AgentCard';
import { Search, BookOpen, PenTool, MessageSquareWarning } from 'lucide-react';

const LoadingTimeline = ({ activeAgent }) => {
  const agents = [
    { title: "Search Agent", icon: Search },
    { title: "Reader Agent", icon: BookOpen },
    { title: "Writer Agent", icon: PenTool },
    { title: "Critic Agent", icon: MessageSquareWarning },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
      {agents.map((agent, index) => {
        let status = 'idle';
        if (activeAgent > index) status = 'success';
        else if (activeAgent === index) status = 'loading';

        return (
          <AgentCard 
            key={index}
            title={agent.title}
            icon={agent.icon}
            status={status}
            delay={index * 0.1}
          />
        );
      })}
    </div>
  );
};

export default LoadingTimeline;
