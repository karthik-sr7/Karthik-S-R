
import React from 'react';
import type { ChatMessage as ChatMessageProps } from '../types';

interface CustomChatMessageProps extends ChatMessageProps {
  botName?: string;
}

export const ChatMessage: React.FC<CustomChatMessageProps> = ({ text, sender, botName = 'RB' }) => {
  const isBot = sender === 'bot';

  const messageClasses = `
    max-w-[85%] md:max-w-[70%] p-3 rounded-2xl shadow-sm text-sm whitespace-pre-wrap
    ${isBot ? 'bg-white text-gray-800 self-start rounded-bl-none' : 'bg-indigo-600 text-white self-end rounded-br-none'}
  `;

  const botIcon = (
    <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0 mr-3">
      {botName}
    </div>
  );

  return (
    <div className={`w-full flex my-2 ${isBot ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex items-start ${isBot ? '' : 'flex-row-reverse'}`}>
        {isBot && botIcon}
        <div className={messageClasses}>
          {text}
        </div>
      </div>
    </div>
  );
};
