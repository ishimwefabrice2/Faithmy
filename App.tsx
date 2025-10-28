
import React, { useState, useEffect, useCallback } from 'react';
import { Message, MessageSender } from './types';
import { sendMessageToAI } from './services/geminiService';
import ChatHeader from './components/ChatHeader';
import MessageList from './components/MessageList';
import ChatInput from './components/ChatInput';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const getInitialMessage = useCallback(async () => {
    setIsLoading(true);
    const initialResponse = await sendMessageToAI("Hello, start the conversation.");
    setMessages([
      {
        id: crypto.randomUUID(),
        text: initialResponse,
        sender: MessageSender.AI,
      },
    ]);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    getInitialMessage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSendMessage = async (text: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      text,
      sender: MessageSender.USER,
    };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setIsLoading(true);

    try {
      const aiResponseText = await sendMessageToAI(text);
      const aiMessage: Message = {
        id: crypto.randomUUID(),
        text: aiResponseText,
        sender: MessageSender.AI,
      };
      setMessages((prevMessages) => [...prevMessages, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        text: "Sorry, something went wrong. Please try again.",
        sender: MessageSender.AI,
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-green-50 font-sans antialiased">
        <div 
            className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10" 
            style={{backgroundImage: "url('https://picsum.photos/seed/rwanda/1920/1080')"}}
        ></div>
        <div className="relative flex flex-col h-full z-10">
            <ChatHeader />
            <MessageList messages={messages} isLoading={isLoading} />
            <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
    </div>
  );
};

export default App;
