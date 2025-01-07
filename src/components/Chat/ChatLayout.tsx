import React from 'react';
import { Header } from '../Layout/Header';
import { Hero } from '../Home/Hero';
import { ChatContainer } from './components/ChatContainer';
import { SearchSection } from './SearchSection/SearchSection';
import { useChatState } from './hooks/useChatState';
import { cn } from '../../utils/cn';

export function ChatLayout() {
  const {
    isTyping,
    isChatActive,
    messages,
    matches,
    setIsChatActive,
    handleUserInput,
    resetChat,
  } = useChatState();

  return (
    <div className="min-h-screen bg-main-gradient text-white">
      <Header showReset={isChatActive} onReset={resetChat} />
      
      <main className="relative min-h-[calc(100vh-5rem)] flex flex-col">
        {/* Hero Section */}
        <div
          className={cn(
            "transition-all duration-500 ease-in-out flex-shrink-0",
            isChatActive ? "opacity-0 invisible h-0" : "opacity-100 visible"
          )}
        >
          <Hero />
        </div>

        {/* Chat Interface */}
        <div className="relative flex-1 flex flex-col">
          {/* Centered Search Section */}
          <div className={cn(
            "flex-1 flex items-start mt-12",
            isChatActive ? "opacity-0 invisible" : "opacity-100 visible"
          )}>
            <SearchSection
              onSubmit={(text) => {
                handleUserInput(text);
                setIsChatActive(true);
              }}
            />
          </div>

          {/* Chat Messages and Bottom Input */}
          <div 
            className={cn(
              "fixed inset-x-0 bottom-0 w-full transition-all duration-500 ease-in-out",
              isChatActive 
                ? "opacity-100 translate-y-0" 
                : "opacity-0 translate-y-8 invisible"
            )}
          >
            <div className="max-w-4xl mx-auto px-4 pb-6">
              <ChatContainer
                messages={messages}
                matches={matches}
                isTyping={isTyping}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}