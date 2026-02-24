import React, { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ChatCircle, X, PaperPlaneTilt, Robot } from "phosphor-react";

const Chatbot: React.FC = () => {
  const ownerName = "Mohan Raj";

  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: `Hi! I'm ${ownerName}'s AI Assistant 🚀 How can I help you today?`,
      isBot: true,
      timestamp: new Date(),
    },
  ]);

  const chatboxRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Floating button animation
  useEffect(() => {
    gsap.fromTo(
      buttonRef.current,
      { scale: 0, rotation: -180 },
      { scale: 1, rotation: 0, duration: 1, delay: 1, ease: "back.out(1.7)" }
    );
  }, []);

  // Open animation
  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(
        chatboxRef.current,
        { opacity: 0, scale: 0.8, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(1.7)" }
      );
    }
  }, [isOpen]);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const toggleChat = () => {
    if (isOpen) {
      gsap.to(chatboxRef.current, {
        opacity: 0,
        scale: 0.8,
        y: 20,
        duration: 0.2,
        onComplete: () => setIsOpen(false),
      });
    } else {
      setIsOpen(true);
    }
  };

  const generateReply = (input: string) => {
    const userInput = input.toLowerCase();

    if (userInput.includes("services")) {
      return `${ownerName} offers Frontend, Backend, Full-Stack Development, Animations, and AI integrations.`;
    }

    if (userInput.includes("contact")) {
      return `You can contact ${ownerName} via the contact form or email: your-email@gmail.com`;
    }

    if (userInput.includes("react") || userInput.includes("gsap")) {
      return `${ownerName} uses React, GSAP, TailwindCSS, and modern UI technologies.`;
    }

    if (userInput.includes("project")) {
      return `Tell me about your project 🚀 ${ownerName} would love to help build it!`;
    }

    return "I'm not sure I understand 🤔 Could you rephrase that?";
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: message,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");

    setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        text: generateReply(message),
        isBot: true,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    }, 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div
          ref={chatboxRef}
          className="mb-4 w-80 h-[420px] backdrop-blur-xl bg-black/80 border border-white/10 rounded-2xl overflow-hidden flex flex-col shadow-2xl"
        >
          {/* Header */}
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-primary rounded-full">
                  <Robot size={18} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-white">
                    {ownerName} AI Assistant
                  </h3>
                  <p className="text-xs text-gray-400">Online</p>
                </div>
              </div>
              <button
                onClick={toggleChat}
                className="p-1 hover:bg-white/10 rounded-full transition"
              >
                <X size={16} className="text-white" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.isBot ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-xl text-sm ${
                    msg.isBot
                      ? "bg-white/10 text-white"
                      : "bg-gradient-primary text-white"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/10">
            <div className="flex space-x-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                className="flex-1 px-3 py-2 bg-white/10 border border-white/10 rounded-lg text-sm text-white placeholder-gray-400 focus:outline-none focus:border-primary"
              />
              <button
                onClick={handleSendMessage}
                className="p-2 bg-gradient-primary rounded-lg hover:scale-105 transition-transform"
              >
                <PaperPlaneTilt size={16} className="text-white" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        ref={buttonRef}
        onClick={toggleChat}
        className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center shadow-glow-primary hover:scale-110 transition-transform"
      >
        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <ChatCircle size={24} className="text-white" />
        )}
      </button>
    </div>
  );
};

export default Chatbot;