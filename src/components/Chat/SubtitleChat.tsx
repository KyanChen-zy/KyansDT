import { useState, useRef, useEffect } from 'react';
import type { KeyboardEvent } from 'react';
import type { Message } from '../../types';

interface SubtitleChatProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
}

export function SubtitleChat({ messages, onSendMessage, isLoading = false }: SubtitleChatProps) {
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const latestMessage = messages.length > 0 ? messages[messages.length - 1] : null;

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [latestMessage?.content]);

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 flex items-center justify-center px-6 py-4 min-h-[100px]">
        {latestMessage ? (
          <div className="w-full max-w-2xl">
            {latestMessage.role === 'user' && (
              <div className="flex justify-end">
                <div className="bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] text-[var(--color-bg-primary)] px-5 py-3 rounded-2xl max-w-[80%] shadow-lg">
                  <p className="text-sm font-medium">{latestMessage.content}</p>
                </div>
              </div>
            )}
            {latestMessage.role === 'assistant' && (
              <div className="flex justify-center">
                <div className="glass-card px-6 py-4 max-w-[90%] border-[var(--color-accent-primary)]/20 w-full">
                  <div 
                    ref={contentRef}
                    className="h-24 overflow-y-auto scrollbar-thin"
                  >
                    <p className="text-sm text-[var(--color-text-primary)] leading-relaxed text-center">
                      {latestMessage.content}
                      {latestMessage.isStreaming && (
                        <span className="inline-block w-1.5 h-4 ml-1 bg-[var(--color-accent-primary)] animate-pulse align-middle" />
                      )}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center">
            <p className="text-[var(--color-text-muted)] text-sm">
              Ask me anything
            </p>
          </div>
        )}
        
        {isLoading && !latestMessage && (
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <span className="w-2 h-2 bg-[var(--color-accent-primary)] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 bg-[var(--color-accent-primary)] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 bg-[var(--color-accent-primary)] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]/30">
        <div className="flex gap-3 max-w-2xl mx-auto">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type message..."
            className="flex-1 h-12 px-4 bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] rounded-xl text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:border-[var(--color-accent-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent-primary)]/50 font-mono text-sm"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="h-12 px-1 bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] text-[var(--color-bg-primary)] font-mono font-semibold rounded-xl hover:scale-105 active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center w-12"
          >
            <img src="/发送.svg" alt="send" className="w-9 h-9" />
          </button>
        </div>
      </div>
    </div>
  );
}
