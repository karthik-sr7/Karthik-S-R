
import React from 'react';

interface QuickReplyProps {
  text: string;
  onClick: (text: string) => void;
}

export const QuickReply: React.FC<QuickReplyProps> = ({ text, onClick }) => {
  return (
    <button
      onClick={() => onClick(text)}
      className="bg-white/80 backdrop-blur-sm text-indigo-600 border border-indigo-300 rounded-full px-4 py-1.5 text-sm hover:bg-indigo-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
    >
      {text}
    </button>
  );
};
