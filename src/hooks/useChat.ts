import { useState, useCallback, useRef } from 'react';
import type { Message, AvatarState } from '../types';
import { difyService } from '../services/dify';
import { defaultResume } from '../data/resume';

interface UseChatReturn {
  messages: Message[];
  isLoading: boolean;
  avatarState: AvatarState;
  currentSpeakingText: string;
  sendMessage: (content: string) => Promise<void>;
  clearMessages: () => void;
}

export function useChat(): UseChatReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [avatarState, setAvatarState] = useState<AvatarState>('idle');
  const [currentSpeakingText, setCurrentSpeakingText] = useState('');
  const conversationIdRef = useRef<string>('');

  const sendMessage = useCallback(async (content: string) => {
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setAvatarState('loading');

    const tempAssistantMessage: Message = {
      id: `msg-${Date.now() + 1}`,
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
      isStreaming: true,
    };

    setMessages((prev) => [...prev, tempAssistantMessage]);

    try {
      if (difyService.isConfigured()) {
        await difyService.sendMessage(
          content,
          conversationIdRef.current,
          (text, isFinal) => {
            setCurrentSpeakingText(text);
            
            if (!isFinal) {
              setAvatarState('speaking');
            }

            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === tempAssistantMessage.id
                  ? { ...msg, content: text, isStreaming: !isFinal }
                  : msg
              )
            );
          }
        );
      } else {
        await simulateResponse(content, tempAssistantMessage.id);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === tempAssistantMessage.id
            ? { 
                ...msg, 
                content: 'Sorry, I encountered an error. Please try again.',
                isStreaming: false 
              }
            : msg
        )
      );
      setAvatarState('idle');
      setCurrentSpeakingText('');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const simulateResponse = async (query: string, messageId: string) => {
    const responses: Record<string, string> = {
      'skills': `Here are my technical skills:\n\n${defaultResume.skills.map(s => `• ${s.name}: ${s.level}% proficiency`).join('\n')}`,
      'project': `I've worked on several notable projects:\n\n${defaultResume.projects.map(p => `• ${p.name}: ${p.description}`).join('\n\n')}`,
      'education': `My educational background:\n\n${defaultResume.education.map(e => `• ${e.school} - ${e.degree} (${e.period})`).join('\n')}`,
      'contact': `You can reach me at:\n• Email: ${defaultResume.email}\n• GitHub: ${defaultResume.github}`,
      'default': `Hi! I'm ${defaultResume.name}, a ${defaultResume.title}.\n\n${defaultResume.bio}\n\nFeel free to ask about my skills, projects, or experience!`,
    };

    const lowerQuery = query.toLowerCase();
    let responseText = responses.default;

    if (lowerQuery.includes('skill')) {
      responseText = responses.skills;
    } else if (lowerQuery.includes('project')) {
      responseText = responses.project;
    } else if (lowerQuery.includes('education') || lowerQuery.includes('school')) {
      responseText = responses.education;
    } else if (lowerQuery.includes('contact') || lowerQuery.includes('email')) {
      responseText = responses.contact;
    }

    for (let i = 0; i < responseText.length; i += 3) {
      const partialText = responseText.slice(0, i + 3);
      setCurrentSpeakingText(partialText);
      setAvatarState('speaking');
      
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId
            ? { ...msg, content: partialText, isStreaming: true }
            : msg
        )
      );

      await new Promise((resolve) => setTimeout(resolve, 20));
    }

    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId
          ? { ...msg, content: responseText, isStreaming: false }
          : msg
      )
    );

    setAvatarState('idle');
    setCurrentSpeakingText('');
  };

  const clearMessages = useCallback(() => {
    setMessages([]);
    conversationIdRef.current = '';
  }, []);

  return {
    messages,
    isLoading,
    avatarState,
    currentSpeakingText,
    sendMessage,
    clearMessages,
  };
}
