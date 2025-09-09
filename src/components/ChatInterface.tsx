"use client";

import { useState, useRef, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import SelectorsPanel from "./SelectorsPanel";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  sources?: Array<{
    title: string;
    url?: string;
    jurisdiction: string;
  }>;
}

interface ChatConfig {
  jurisdiction: string;
  sector: string;
  area: string;
  document: string;
  docType: string;
  agentInstruction: string;
  selectedDocuments?: string[];
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [config, setConfig] = useState<ChatConfig>({
    jurisdiction: "",
    sector: "",
    area: "",
    document: "",
    docType: "",
    agentInstruction: "",
    selectedDocuments: [],
  });
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch('/api/vertex/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [
            ...messages.map(m => ({ role: m.role, content: m.content })),
            { role: 'user', content: input.trim() }
          ],
          jurisdiction: config.jurisdiction,
          sector: config.sector,
          agentInstruction: config.agentInstruction,
          corpora: config.selectedDocuments || []
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      const data = await response.json();
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.text || 'Sorry, I encountered an error processing your request.',
        timestamp: new Date(),
        sources: data.sources || [],
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error processing your request. Please try again.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <div className="grid grid-rows-[auto_1fr_auto] h-[calc(100vh-200px)] gap-6">
      {/* Configuration Panel */}
      <div className="glass rounded-xl p-5 border border-[color:var(--glass-border)]">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold mb-2">AJAX Configuration</h2>
            <p className="text-sm text-[color:var(--muted)] opacity-80">Configure jurisdiction, sector, and document context</p>
          </div>
          {messages.length > 0 && (
            <button
              onClick={clearChat}
              className="text-sm text-[color:var(--muted)] hover:text-[color:var(--foreground)] transition-colors"
            >
              Clear Chat
            </button>
          )}
        </div>
        <SelectorsPanel value={config} onChange={setConfig} />
      </div>
      
      {/* Messages Area */}
      <section className="glass rounded-xl border border-[color:var(--glass-border)] flex flex-col">
        <div className="flex-1 overflow-auto p-6">
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[color:var(--accent)] to-blue-600 flex items-center justify-center mx-auto shadow-lg">
                  <div className="text-white font-bold text-2xl">AVA</div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">AVA AJAX Assistant</h3>
                  <p className="text-sm text-[color:var(--muted)] opacity-80">Ready to help you generate VARA compliance documents</p>
                  <div className="glass-subtle rounded-lg p-3 max-w-md mx-auto">
                    <p className="text-xs text-[color:var(--muted)] opacity-70">
                      Configure your parameters above, then ask me to create policies, procedures, or any compliance documentation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-xl p-4 ${
                      message.role === 'user'
                        ? 'bg-[color:var(--accent)] text-white'
                        : 'glass-subtle border border-[color:var(--glass-border)]'
                    }`}
                  >
                    <div className="text-sm whitespace-pre-wrap">{message.content}</div>
                    {message.sources && message.sources.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-[color:var(--glass-border)] opacity-80">
                        <div className="text-xs text-[color:var(--muted)] mb-2">Sources:</div>
                        <div className="space-y-1">
                          {message.sources.map((source, index) => (
                            <div key={index} className="text-xs">
                              <span className="font-medium">{source.title}</span>
                              <span className="text-[color:var(--muted)]"> • {source.jurisdiction}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="text-xs text-[color:var(--muted)] mt-2 opacity-60">
                      {message.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="max-w-[80%] rounded-xl p-4 glass-subtle border border-[color:var(--glass-border)]">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-[color:var(--accent)] rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-[color:var(--accent)] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-[color:var(--accent)] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                      <span className="text-sm text-[color:var(--muted)]">Thinking...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </section>
      
      {/* Input Form */}
      <form onSubmit={sendMessage} className="flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 input p-4 rounded-xl text-sm placeholder:text-[color:var(--muted)] placeholder:opacity-60"
          placeholder="Generate a VARA compliance policy for broker custody requirements..."
          disabled={isLoading}
        />
        <button 
          type="submit"
          disabled={isLoading || !input.trim()}
          className="btn-primary px-6 py-4 rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </form>
    </div>
  );
}
