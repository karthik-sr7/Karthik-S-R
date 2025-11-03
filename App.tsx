
import React, { useState, useEffect, useRef } from 'react';
import type { ChatMessage as Message } from './types';
import { sendMessageToBot, resetChats } from './services/geminiService';
import { ChatMessage } from './components/ChatMessage';
import { QuickReply } from './components/QuickReply';
import { TypingIndicator } from './components/TypingIndicator';

const karnatakaEmblem = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48ZyBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iNCI+PHBhdGggZD0iTTc1LjgxIDQyLjI0TDEwMy40MyA2MS4yNGM0LjQzIDMuMSA0LjQzIDkuNCAwIDEyLjVsLTI3LjYyIDE5YzIuNDYgMS40MyA0LjM1IDMuMSA1LjYgNC45TDExMS4xIDY4YTE0LjM3IDE0LjM3IDAgMCAwIDAtMjAuM2wtMjcuNjgtMTkuMWMtMS4yNC0uODUtMi43LTEuNC00LjI0LTEuNnoiLz48cGF0aCBkPSJNNTIuMTkgNDIuMjRMMjQuNTcgNjEuMjRjLTQuNDMgMy4xLTQuNDMgOS40IDAgMTIuNWwyNy42MiAxOWMtMi40NiAxLjQzLTQuMzUgMy4xLTUuNiA0LjlMMTYuOSA2OGExNC4zNyAxNC4zNyAwIDAgMSAwLTIwLjNsMjcuNjgtMTkuMWMxLjI0LS44NSAyLjctMS40IDQuMjQtMS42eiIvPjxwYXRoIGQ9Ik02My42NCAyNC40M2wxNC4xOCA5Ljg1YS45MS45MSAwIDAgMSAwIDEuNTJMNjMuNjQgNDUuNjNhLjkxLjkxIDAgMCAxLTEuMjggMGwtMTQuMTgtOS44NGEuOTEuOTEgMCAwIDEgMC0xLjUybDE0LjE4LTkuODRhLjkxLjkxIDAgMCAxIDEuMjggMHoiLz48cGF0aCBkPSJNNzguNjIgNzkuMjNsLTIuMjMtMy4yOGMtMi40MS0zLjU1LTYuNTYtNC4yLTkuOTYtMS42bC0xLjEzLjcxYy0zLjQyIDIuNTgtMy40MiA3LjQyIDAgMTAuMDJsMS4xMy43MWMzLjM4IDIuNTggNy41NSAxLjkzIDkuOTYtMS42MWwyLjIzLTMuMjgtLjAxLjAxeiIvPjxwYXRoIGQ9Ik00OS4zOCA3OS4yM2wyLjIzLTMuMjhjMi40MS0zLjU1IDYuNTYtNC4yIDkuOTYtMS42bDEuMTMuNzFjMy40MiAyLjU4IDMuNDIgNy40MiAwIDEwLjAybC0xLjEzLjcxYy0zLjM4IDIuNTgtNy41NSAxLjkzLTkuOTYtMS42MWwtMi4yMy0zLjI4LjAxLjAxeiIvPjwvZz48L3N2Zz4=`;

const uiText = {
  kn: {
    title: "ಕರ್ನಾಟಕ ರಿಯಲ್ ಎಸ್ಟೇಟ್ ಚಾಟ್‌ಬಾಟ್",
    placeholder: "ನಗರದ ಬಗ್ಗೆ ಕೇಳಿ ಅಥವಾ ಹೋಲಿಕೆ ಮಾಡಿ...",
    initialMessage: "ನಮಸ್ಕಾರ! ನಾನು ರಿಯಾಲ್ಟಿಬಾಟ್. ಕರ್ನಾಟಕದ ಪ್ರಮುಖ ನಗರಗಳಲ್ಲಿನ ರಿಯಲ್ ಎಸ್ಟೇಟ್ ಬೆಳವಣಿಗೆಯ ಬಗ್ಗೆ ನಾನು ಮಾಹಿತಿ ನೀಡಬಲ್ಲೆ. ಯಾವ ನಗರದ ಬಗ್ಗೆ ತಿಳಿಯಲು ಬಯಸುತ್ತೀರಿ?",
    quickReplies: ["ಬೆಂಗಳೂರು ಟ್ರೆಂಡ್ಸ್", "ಮೈಸೂರು ಮತ್ತು ಹುಬ್ಬಳ್ಳಿ ಹೋಲಿಕೆ", "ಟಾಪ್ ಹೂಡಿಕೆ ಸ್ಥಳಗಳು"],
    switchLang: "English",
    botName: "ಆರ್‌ಬಿ"
  },
  en: {
    title: "Karnataka Real Estate Chatbot",
    placeholder: "Ask about a city or compare two...",
    initialMessage: "Hi! I'm RealtyBot. I can provide insights into real estate growth in major Karnataka cities. Which city would you like to know about?",
    quickReplies: ["Bangalore trends", "Compare Mysore and Hubli", "Top Investment Areas"],
    switchLang: "ಕನ್ನಡ",
    botName: "RB"
  }
};


const App: React.FC = () => {
  const [language, setLanguage] = useState<'kn' | 'en'>('kn');
  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const currentUiText = uiText[language];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const resetChat = () => {
    setIsLoading(true);
    resetChats(); // Reset backend chat sessions
    const initialBotMessage: Message = {
      id: Date.now().toString(),
      text: currentUiText.initialMessage,
      sender: 'bot',
    };
    setMessages([initialBotMessage]);
    setIsLoading(false);
  };

  useEffect(() => {
    resetChat();
  }, [language]);


  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    const trimmedText = text.trim();
    if (!trimmedText || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: trimmedText,
      sender: 'user',
    };
    setMessages(prev => [...prev, userMessage]);
    setUserInput('');
    setIsLoading(true);

    try {
      const botResponseText = await sendMessageToBot(trimmedText, language);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponseText,
        sender: 'bot',
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Sorry, something went wrong. Please try again.",
        sender: 'bot',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const toggleLanguage = () => {
    setLanguage(prev => prev === 'kn' ? 'en' : 'kn');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(userInput);
  };
  
  const handleQuickReplyClick = (text: string) => {
    handleSendMessage(text);
  };

  return (
    <div 
      className="flex flex-col h-screen font-sans"
      style={{
        background: 'linear-gradient(135deg, #FCDD4D, #E82936)', // Yellow to Red gradient
      }}
    >
      <div className="absolute inset-0 bg-no-repeat bg-center opacity-5 pointer-events-none" style={{ backgroundImage: `url("${karnatakaEmblem}")`, backgroundSize: '400px 400px' }}></div>
      <header className="bg-white/80 backdrop-blur-sm shadow-md p-4 border-b border-gray-200/50 z-10 flex justify-between items-center relative">
        <h1 className="text-xl font-bold text-center text-gray-800 flex-1 ml-24">
          <span role="img" aria-label="building icon" className="mr-2">🏙️</span>
          {currentUiText.title}
        </h1>
        <button
          onClick={toggleLanguage}
          className="bg-white/80 backdrop-blur-sm text-indigo-600 border border-indigo-300 rounded-full px-4 py-1.5 text-sm hover:bg-indigo-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 font-bold absolute right-4"
        >
          {currentUiText.switchLang}
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-6 z-0">
        <div className="max-w-3xl mx-auto flex flex-col space-y-4">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} text={msg.text} sender={msg.sender} botName={currentUiText.botName} />
          ))}
          {isLoading && <TypingIndicator botName={currentUiText.botName}/>}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-200/50 p-4 sticky bottom-0 z-10">
        <div className="max-w-3xl mx-auto">
           {messages.length <= 1 && !isLoading && (
            <div className="flex flex-wrap gap-2 mb-3 justify-center">
              {currentUiText.quickReplies.map((text, index) => (
                <QuickReply key={index} text={text} onClick={handleQuickReplyClick} />
              ))}
            </div>
          )}
          <form onSubmit={handleFormSubmit} className="flex items-center space-x-3">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder={currentUiText.placeholder}
              className="flex-1 w-full px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !userInput.trim()}
              className="bg-indigo-600 text-white rounded-full p-2.5 hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 flex-shrink-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
              </svg>
            </button>
          </form>
        </div>
      </footer>
    </div>
  );
};

export default App;
