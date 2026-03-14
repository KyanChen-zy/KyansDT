import type { Message } from '../types';

interface DifyRequest {
  query: string;
  user: string;
  conversation_id?: string;
  files?: string[];
}

interface DifyResponse {
  conversation_id: string;
  answer: string;
}

type MessageHandler = (message: string, isFinal: boolean) => void;

export class DifyService {
  private baseUrl: string;
  private apiKey: string;
  private appId: string;

  constructor() {
    this.baseUrl = import.meta.env.VITE_DIFY_BASE_URL || 'https://api.dify.ai/v1';
    this.apiKey = import.meta.env.VITE_DIFY_API_KEY || '';
    this.appId = import.meta.env.VITE_DIFY_APP_ID || '';
  }

  private getHeaders() {
    return {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json',
    };
  }

  async sendMessage(
    query: string,
    conversationId?: string,
    onMessage?: MessageHandler
  ): Promise<{ conversationId: string; message: Message }> {
    const userId = 'anonymous-user';

    const assistantMessage: Message = {
      id: `msg-${Date.now() + 1}`,
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
      isStreaming: true,
    };

    if (!onMessage) {
      const response = await fetch(`${this.baseUrl}/chat-messages`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({
          query,
          user: userId,
          conversation_id: conversationId,
          app_id: this.appId,
        } as DifyRequest & { app_id: string }),
      });

      if (!response.ok) {
        throw new Error(`Dify API error: ${response.status}`);
      }

      const data: DifyResponse = await response.json();
      
      return {
        conversationId: data.conversation_id,
        message: {
          ...assistantMessage,
          content: data.answer,
          isStreaming: false,
        },
      };
    }

    const response = await fetch(`${this.baseUrl}/chat-messages`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({
        query,
        user: userId,
        conversation_id: conversationId,
        app_id: this.appId,
        response_mode: 'streaming',
      } as DifyRequest & { app_id: string; response_mode: string }),
    });

    if (!response.ok) {
      throw new Error(`Dify API error: ${response.status}`);
    }

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error('Failed to read response stream');
    }

    const decoder = new TextDecoder();
    let conversationIdResult = conversationId || '';
    let fullContent = '';

    try {
      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              
              if (data.event === 'message') {
                fullContent += data.answer;
                conversationIdResult = data.conversation_id;
                onMessage(fullContent, false);
              } else if (data.event === 'message_end') {
                onMessage(fullContent, true);
              }
            } catch {
              continue;
            }
          }
        }
      }
    } finally {
      reader.releaseLock();
    }

    return {
      conversationId: conversationIdResult,
      message: {
        ...assistantMessage,
        content: fullContent,
        isStreaming: false,
      },
    };
  }

  isConfigured(): boolean {
    return !!(this.apiKey && this.appId);
  }
}

export const difyService = new DifyService();
