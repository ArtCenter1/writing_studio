
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Wand2, Check } from 'lucide-react';
import type { ChatMessage } from '../types';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Spinner } from './ui/Spinner';

interface WritersRoomProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  onApplySuggestion: (messageId: string, suggestion: string) => void;
}

const WritersRoom: React.FC<WritersRoomProps> = ({ messages, onSendMessage, isLoading, onApplySuggestion }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-bmad-surface overflow-hidden">
      <div className="p-4 border-b border-bmad-border">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Bot className="w-5 h-5 text-bmad-primary" />
          Writer's Room
        </h3>
        <p className="text-sm text-bmad-text-secondary">Chat with your AI writing agent.</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
            {message.role === 'model' && (
              <div className="w-8 h-8 rounded-full bg-bmad-primary flex-shrink-0 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
            )}
            <div className={`max-w-xs md:max-w-sm rounded-lg p-3 ${message.role === 'user' ? 'bg-bmad-primary text-white rounded-br-none' : 'bg-bmad-border text-bmad-text-primary rounded-bl-none'}`}>
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              {message.suggestion && (
                <div className="mt-3 pt-3 border-t border-bmad-surface">
                  <p className="text-xs text-bmad-text-secondary mb-2">Agent Suggestion:</p>
                  <blockquote className="text-sm p-2 bg-bmad-bg/50 rounded-md border-l-2 border-bmad-primary italic">
                    {message.suggestion}
                  </blockquote>
                   <Button 
                    size="sm" 
                    className="w-full mt-3" 
                    onClick={() => onApplySuggestion(message.id, message.suggestion!)}
                    disabled={message.isApplying}
                    >
                    {message.isApplying ? <Check className="w-4 h-4 mr-2" /> : <Wand2 className="w-4 h-4 mr-2" />}
                    {message.isApplying ? 'Applied' : 'Apply Suggestion'}
                   </Button>
                </div>
              )}
            </div>
            {message.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-bmad-border flex-shrink-0 flex items-center justify-center">
                <User className="w-5 h-5 text-bmad-text-secondary" />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex items-start gap-3">
             <div className="w-8 h-8 rounded-full bg-bmad-primary flex-shrink-0 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
            <div className="max-w-xs md:max-w-sm rounded-lg p-3 bg-bmad-border text-bmad-text-primary rounded-bl-none flex items-center">
                <Spinner />
                <span className="text-sm ml-2 text-bmad-text-secondary">Thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-bmad-border">
        <form onSubmit={handleSend} className="flex items-center space-x-2">
          <Input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask the agent..."
            className="flex-1"
            disabled={isLoading}
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
            {isLoading ? <Spinner /> : <Send className="w-4 h-4" />}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default WritersRoom;
