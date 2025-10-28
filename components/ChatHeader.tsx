
import React from 'react';

const ChatHeader: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md p-4 border-b border-green-200">
      <div className="max-w-4xl mx-auto flex items-center space-x-3">
        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        </div>
        <div>
            <h1 className="text-xl font-bold text-gray-800">Visit Rwanda AI</h1>
            <p className="text-sm text-green-700">Your Personal Travel Assistant</p>
        </div>
      </div>
    </header>
  );
};

export default ChatHeader;
