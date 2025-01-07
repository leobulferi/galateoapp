import React, { useState } from 'react';
import { Send, Bot } from 'lucide-react';
import { profiles } from '../data/profiles';
import { MatchCard } from './MatchCard';

export function Chat() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ text: string; isUser: boolean }[]>([
    { text: "Hello! Tell me what kind of date you're looking for, and I'll find your perfect match! For example: 'I want to go eat sushi with a brunette from Milan'", isUser: false }
  ]);
  const [matches, setMatches] = useState<typeof profiles>([]);

  const findMatches = (query: string) => {
    const lowercaseQuery = query.toLowerCase();
    return profiles.filter(profile => {
      const matchesLocation = profile.location.toLowerCase().includes(lowercaseQuery);
      const matchesFeatures = profile.features.some(feature => 
        lowercaseQuery.includes(feature.toLowerCase())
      );
      const matchesInterests = profile.interests.some(interest =>
        lowercaseQuery.includes(interest.toLowerCase())
      );
      return matchesLocation || matchesFeatures || matchesInterests;
    }).slice(0, 3);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessages = [
      ...messages,
      { text: input, isUser: true },
    ];

    const foundMatches = findMatches(input);
    const responseText = foundMatches.length 
      ? "I found some great matches for you! Check them out below 👇"
      : "I couldn't find exact matches for your preferences. Try being more general or changing some criteria!";

    newMessages.push({ text: responseText, isUser: false });

    setMessages(newMessages);
    setMatches(foundMatches);
    setInput('');
  };

  return (
    <div className="max-w-4xl mx-auto p-4 h-screen flex flex-col">
      <div className="bg-white rounded-lg shadow-lg p-6 flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto mb-4 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-3 ${
                  message.isUser
                    ? 'bg-blue-500 text-white rounded-br-none'
                    : 'bg-gray-100 text-gray-800 rounded-bl-none'
                }`}
              >
                {!message.isUser && index === 0 && (
                  <Bot className="inline-block mr-2 h-5 w-5" />
                )}
                {message.text}
              </div>
            </div>
          ))}
        </div>

        {matches.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {matches.map((match) => (
              <MatchCard key={match.id} profile={match} />
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your perfect date..."
            className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}