import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChatMessage } from "../types";
import { Send, Bot, User, CornerDownLeft, Sparkles } from "lucide-react";

export default function AIConcierge() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "initial",
      role: "assistant",
      content: "Benvenuto. I am the virtual Chief Development Engineer for the SF90 Spider. Ask me anything about the hybrid power mechanics, aerodynamics, or tailor-made options. How may I assist you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const threadEndRef = useRef<HTMLDivElement>(null);

  // Quick helper prompts
  const quickPrompts = [
    "Tell me about the 986 HP Powertrain",
    "What does Qualify mode do?",
    "How does the Active Gurney work?",
    "What is the RAC-e Torque Vectoring?",
  ];

  // Auto scroll chat thread to bottom
  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      // Map chat messages payload to our server API endpoint `/api/chat`
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Response failed");
      }

      const assistantMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: "error",
        role: "assistant",
        content: "I apologize, our Maranello servers are experiencing temporary telemetric interference. Please test our offline mode or try again shortly.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="concierge" className="py-24 bg-matte-black border-b border-white/5 relative select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="space-y-4 mb-12 text-center">
          <div className="font-mono text-[10px] tracking-[0.3em] text-neutral-400 uppercase flex items-center justify-center space-x-2">
            <Sparkles size={10} className="text-white animate-pulse" />
            <span>AI CONCIERGE & TELEMETRIC INTELLIGENCE</span>
          </div>
          <div className="flex flex-col items-center my-2">
            <h2 className="text-[50px] md:text-[80px] font-extrabold leading-none tracking-tighter mb-[-12px] md:mb-[-22px] text-white uppercase">
              CHIEF ENGINEER
            </h2>
            <h2 className="text-[50px] md:text-[80px] font-light leading-none tracking-tighter text-neutral-400 italic">
              Telemetry
            </h2>
          </div>
          <p className="font-sans text-xs md:text-sm text-neutral-400 max-w-lg mx-auto">
            Interact with our virtual Chief Engineer in Maranello to analyze specifications, aerodynamics, custom paint trims, or configure performance specs.
          </p>
        </div>

        {/* Side-split Dual Columns layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Chat Thread Feed */}
          <div className="col-span-1 lg:col-span-3 flex flex-col h-[520px] liquid-glass-intense border border-white/10 rounded-3xl overflow-hidden shadow-lg">
            {/* Top Bar for Chat Feed */}
            <div className="bg-neutral-900/50 backdrop-blur-md px-4 py-3.5 border-b border-white/10 flex justify-between items-center font-mono text-[8px] text-neutral-400">
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span className="text-white uppercase font-bold">TELEMETRY FEED</span>
              </div>
            </div>

            {/* Messages Thread Container */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4 no-scrollbar bg-neutral-950/40">
              {messages.map((msg) => {
                const isAssistant = msg.role === "assistant";
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start space-x-3 max-w-[90%] ${
                      isAssistant ? "mr-auto" : "ml-auto flex-row-reverse space-x-reverse"
                    }`}
                  >
                    {/* Icon Avatar */}
                    <div className={`p-2 rounded-xl flex-shrink-0 ${isAssistant ? "liquid-glass border border-white/10" : "bg-white/10 border border-white/5"}`}>
                      {isAssistant ? <Bot size={12} className="text-white" /> : <User size={12} className="text-neutral-300" />}
                    </div>

                    {/* Bubble content */}
                    <div className="space-y-1">
                      <div
                        className={`p-3 rounded-2xl text-[11px] leading-relaxed font-sans ${
                          isAssistant
                            ? "liquid-glass border border-white/5 text-neutral-200"
                            : "bg-white text-black font-semibold shadow-sm"
                        }`}
                      >
                        {msg.content}
                      </div>
                      <span className="text-[7px] font-mono text-neutral-400 block text-right">
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Waiting/Typing status loader indicator */}
              {isLoading && (
                <div className="flex items-start space-x-3 max-w-[90%] mr-auto">
                  <div className="p-2 rounded-xl liquid-glass border border-white/10">
                    <Bot size={12} className="text-white animate-bounce" />
                  </div>
                  <div className="p-3 rounded-2xl liquid-glass border border-white/5 text-neutral-400 text-[10px] italic flex items-center space-x-1.5 shadow-sm">
                    <span className="w-1 h-1 rounded-full bg-neutral-400 animate-bounce" />
                    <span className="w-1 h-1 rounded-full bg-neutral-400 animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1 h-1 rounded-full bg-neutral-400 animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={threadEndRef} />
            </div>
          </div>

          {/* Middle 50% Area completely empty */}
          <div className="hidden lg:block lg:col-span-6 h-full pointer-events-none" />

          {/* Right Column: Interaction & Transmission Control Panel */}
          <div className="col-span-1 lg:col-span-3 flex flex-col h-[520px] justify-between liquid-glass border border-white/10 rounded-3xl overflow-hidden shadow-lg">
            {/* Top Connection Bar */}
            <div className="bg-neutral-900/50 backdrop-blur-md px-4 py-3.5 border-b border-white/10 flex justify-between items-center font-mono text-[8px] text-neutral-400">
              <span className="text-white uppercase font-bold">TRANSMISSION CONTROL</span>
              <span>LATENCY: 12ms</span>
            </div>

            {/* Quick Prompts Vertical List */}
            <div className="flex-grow p-4 flex flex-col justify-start space-y-2 overflow-y-auto no-scrollbar">
              <span className="font-display font-bold text-[9px] tracking-widest text-neutral-400 uppercase mb-1">Suggested Inquiries</span>
              {quickPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => handleSendMessage(p)}
                  disabled={isLoading}
                  className="w-full text-left p-3 border border-white/5 hover:border-white/15 rounded-xl font-sans text-[10px] text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10 transition-colors cursor-none"
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Chat Input form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="p-3 bg-neutral-900/80 border-t border-white/10 flex flex-col space-y-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                placeholder="Inquire..."
                className="w-full liquid-glass-input rounded-xl px-3 py-2 text-xs text-white bg-black/40 focus:outline-none focus:border-white placeholder-neutral-500 font-sans cursor-none"
                aria-label="Ask chief engineer"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="w-full py-3 bg-white hover:bg-neutral-100 text-black disabled:bg-white/5 disabled:text-neutral-500 disabled:border-white/5 rounded-xl font-display text-[9px] tracking-widest uppercase font-semibold cursor-none transition-all duration-300 flex items-center justify-center space-x-1.5 shadow-md"
              >
                <Send size={10} />
                <span>Transmit</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
