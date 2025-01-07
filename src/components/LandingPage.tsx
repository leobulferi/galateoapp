import React from 'react';
import { Header } from './Layout/Header';
import { Hero } from './Home/Hero';
import { SearchSection } from './Chat/SearchSection/SearchSection';
import { CallToAction } from './Home/CallToAction';
import { LegalFooter } from './Layout/LegalFooter';
import { useChatState } from './Chat/hooks/useChatState';
import { ChatContainer } from './Chat/components/ChatContainer';
import { useProfile } from '../hooks/useProfile';
import { cn } from '../utils/cn';

interface LandingPageProps {
  openProfileModal: () => void;
}

export function LandingPage({ openProfileModal }: LandingPageProps) {
  const {
    isTyping,
    isChatActive,
    messages,
    matches,
    setIsChatActive,
    handleUserInput,
    resetChat,
  } = useChatState();

  const { profile } = useProfile();
  const hasCompleteProfile = profile?.profile_status === 'complete';

  const handleChatInput = (text: string) => {
    if (!hasCompleteProfile) {
      openProfileModal();
      return;
    }
    handleUserInput(text);
    setIsChatActive(true);
  };

  return (
    <div className="min-h-screen bg-background text-white">
      <Header 
        showReset={isChatActive} 
        onReset={resetChat}
        isChatActive={isChatActive}
      />
      
      <main className="relative">
        <div
          className={cn(
            "min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center transition-all duration-500 ease-in-out",
            isChatActive ? "opacity-0 invisible h-0" : "opacity-100 visible"
          )}
        >
          <div className="w-full">
            <Hero />
            <div className="relative -mt-8">
              <SearchSection onSubmit={handleChatInput} />
            </div>
          </div>
        </div>

        <div 
          className={cn(
            "fixed inset-0 top-16 bg-background transition-all duration-500 ease-in-out overflow-hidden",
            isChatActive 
              ? "opacity-100 translate-y-0" 
              : "opacity-0 translate-y-8 pointer-events-none"
          )}
        >
          <div className="h-full">
            <ChatContainer
              messages={messages}
              matches={matches}
              isTyping={isTyping}
              onSubmit={handleChatInput}
            />
          </div>
        </div>

        <div className={cn(
          "transition-opacity duration-500",
          isChatActive ? "opacity-0 invisible" : "opacity-100 visible"
        )}>
          <CallToAction />
          <LegalFooter />
        </div>
      </main>
    </div>
  );
}