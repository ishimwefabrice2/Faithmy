import React from 'react';
import UsersIcon from './icons/UsersIcon';

const ChatHeader: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm p-4 border-b border-slate-200">
      <div className="max-w-4xl mx-auto flex items-center space-x-3">
        <div className="w-12 h-12 bg-gradient-to-br from-slate-700 to-slate-800 rounded-full flex items-center justify-center">
            <UsersIcon />
        </div>
        <div>
            <h1 className="text-xl font-bold text-gray-800">UEIDR Planning Assistant</h1>
            <p className="text-sm text-slate-600">Collaboration for Ishimwe Fabrice & Partners</p>
        </div>
      </div>
    </header>
  );
};

export default ChatHeader;