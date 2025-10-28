
import React from 'react';
import { Message, MessageSender } from '../types';

interface MessageBubbleProps {
  message?: Message;
  isLoading?: boolean;
}

const LoadingBubble: React.FC = () => (
  <div className="flex justify-start items-center mb-4">
    <div className="w-10 h-10 rounded-full bg-green-500 flex-shrink-0 flex items-center justify-center mr-3">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    </div>
    <div className="bg-white rounded-lg p-3 shadow-sm">
      <div className="flex items-center space-x-1">
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse [animation-delay:0.2s]"></div>
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse [animation-delay:0.4s]"></div>
      </div>
    </div>
  </div>
);

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isLoading }) => {
  if (isLoading) {
    return <LoadingBubble />;
  }

  if (!message) return null;

  const isUser = message.sender === MessageSender.USER;

  const bubbleClasses = isUser
    ? 'bg-blue-500 text-white'
    : 'bg-white text-gray-800 shadow-sm';
  const containerClasses = isUser ? 'justify-end' : 'justify-start';

  return (
    <div className={`flex items-end mb-4 ${containerClasses}`}>
       {!isUser && (
         <div className="w-10 h-10 rounded-full bg-green-500 flex-shrink-0 flex items-center justify-center mr-3">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
             </svg>
         </div>
       )}
       <div
        className={`max-w-md md:max-w-2xl rounded-lg p-4 ${bubbleClasses}`}
        style={{
            borderTopLeftRadius: isUser ? '1rem' : '0.25rem',
            borderTopRightRadius: isUser ? '0.25rem' : '1rem',
            borderBottomLeftRadius: '1rem',
            borderBottomRightRadius: '1rem',
        }}
      >
        <p className="whitespace-pre-wrap">{message.text}</p>
      </div>
    </div>
  );
};

export default MessageBubble;
