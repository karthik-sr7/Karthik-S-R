
import React from 'react';

interface TypingIndicatorProps {
  botName?: string;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({ botName = 'RB' }) => {
  return (
    <div className="flex items-center self-start my-2">
      <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0 mr-3">
        {botName}
      </div>
      <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm flex items-center space-x-1.5">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
      </div>
    </div>
  );
};
