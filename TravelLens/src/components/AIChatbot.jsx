import React, { useState, useRef, useEffect } from 'react';
import { plannerAPI } from '../services/api';
import { MessageSquare, X, Send, Compass, Sparkles, HelpCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const AIChatbot = () => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Vanakkam! Welcome to TravelLens AI Assistant. I am your intelligent Dravidian heritage tour guide. How can I help you today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputText.trim();
    if (!text) return;

    if (!textToSend) setInputText("");

    const newMessages = [
      ...messages,
      {
        sender: 'user',
        text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];

    setMessages(newMessages);
    setIsTyping(true);

    try {
      // Map frontend message format to backend chat history format
      const backendHistory = newMessages.slice(0, -1).map(msg => ({
        sender: msg.sender,
        text: msg.text
      }));

      const response = await plannerAPI.sendChatMessage(text, backendHistory);
      
      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: response.data.reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (error) {
      console.error("Chatbot communication failed:", error);
      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: "I apologize, but I am having trouble connecting to my knowledge base right now. Please try again in a moment.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const handleQuickPrompt = (prompt) => {
    handleSendMessage(prompt);
  };

  const quickPrompts = [
    "Plan my trip",
    "What is the history of Brihadeeswarar Temple?",
    "Suggest places"
  ];

  return (
    <div className="position-fixed bottom-0 end-0 m-3 m-md-4" style={{ zIndex: 1050 }}>
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          className="btn btn-premium bot-float-btn rounded-circle d-flex align-items-center justify-content-center shadow-lg p-0"
          style={{ width: '60px', height: '60px' }}
          onClick={() => setIsOpen(true)}
          title="Ask TravelLens AI"
        >
          <MessageSquare size={26} />
        </button>
      )}

      {/* Slide-up Chat Window */}
      {isOpen && (
        <div
          className="glass-card shadow-lg d-flex flex-column"
          style={{
            width: '350px',
            maxWidth: 'calc(100vw - 32px)',
            height: '480px',
            bottom: '0',
            right: '0',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-secondary)'
          }}
        >
          {/* Chat Header */}
          <div className="p-3 d-flex align-items-center justify-content-between border-bottom" style={{ borderColor: 'var(--border-color)', background: 'linear-gradient(135deg, rgba(30,58,138,0.1), rgba(14,165,233,0.1))', borderTopLeftRadius: '16px', borderTopRightRadius: '16px' }}>
            <div className="d-flex align-items-center gap-2">
              <div className="bg-primary bg-opacity-10 p-1.5 rounded-circle text-primary">
                <Compass size={18} className="text-info" />
              </div>
              <div>
                <h6 className="m-0 fw-bold font-heading d-flex align-items-center gap-1" style={{ color: 'var(--text-primary)' }}>
                  TravelLens Guide <Sparkles size={12} className="text-warning animate-pulse" />
                </h6>
                <span className="small text-success fw-medium d-flex align-items-center gap-1">
                  <span className="bg-success rounded-circle d-inline-block" style={{ width: '6px', height: '6px' }}></span> Online
                </span>
              </div>
            </div>
            <button className="btn btn-link text-muted p-1 border-0 shadow-none" onClick={() => setIsOpen(false)}>
              <X size={18} />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-grow-1 p-3 overflow-y-auto" style={{ maxHeight: '310px' }}>
            <div className="d-flex flex-column gap-3">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`d-flex ${msg.sender === 'user' ? 'justify-content-end' : 'justify-content-start'}`}
                >
                  <div
                    className={`p-2.5 px-3 rounded-3 max-w-75 ${
                      msg.sender === 'user'
                        ? 'bg-primary text-white rounded-bottom-end-0 shadow-sm'
                        : 'border text-dark rounded-bottom-start-0 shadow-sm'
                    }`}
                    style={{
                      backgroundColor: msg.sender === 'user' ? 'var(--color-primary)' : 'var(--bg-primary)',
                      borderColor: msg.sender === 'user' ? 'var(--color-primary)' : 'var(--border-color)',
                      color: msg.sender === 'user' ? '#fff' : 'var(--text-primary)',
                      fontSize: '0.9rem',
                      lineHeight: '1.3'
                    }}
                  >
                    <p className="mb-0">{msg.text}</p>
                    <span className="d-block text-end mt-1 text-muted" style={{ fontSize: '0.7rem', color: msg.sender === 'user' ? 'rgba(255,255,255,0.7)' : 'var(--text-muted)' }}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="d-flex justify-content-start">
                  <div
                    className="p-2 px-3 rounded-3 border bg-light text-muted d-flex align-items-center gap-1.5"
                    style={{ fontSize: '0.9rem', backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}
                  >
                    <span className="spinner-grow spinner-grow-sm text-info" role="status" style={{ width: '6px', height: '6px' }}></span>
                    <span className="spinner-grow spinner-grow-sm text-info" role="status" style={{ width: '6px', height: '6px', animationDelay: '0.2s' }}></span>
                    <span className="spinner-grow spinner-grow-sm text-info" role="status" style={{ width: '6px', height: '6px', animationDelay: '0.4s' }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Quick Prompts Container */}
          <div className="px-3 pb-2 d-flex flex-wrap gap-1.5 border-top pt-2" style={{ borderColor: 'var(--border-color)', fontSize: '0.8rem' }}>
            {quickPrompts.map((prompt, i) => (
              <button
                key={i}
                className="btn btn-sm btn-outline-secondary py-0.5 px-2 rounded-pill d-flex align-items-center gap-1"
                style={{ fontSize: '0.75rem', borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
                onClick={() => handleQuickPrompt(prompt)}
                disabled={isTyping}
              >
                <HelpCircle size={10} /> {prompt.length > 20 ? prompt.slice(0, 18) + '...' : prompt}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <div className="p-3 border-top d-flex gap-2" style={{ borderColor: 'var(--border-color)', borderBottomLeftRadius: '16px', borderBottomRightRadius: '16px' }}>
            <input
              type="text"
              className="form-control rounded-pill px-3 shadow-none border"
              placeholder="Ask anything..."
              style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', borderColor: 'var(--border-color)', fontSize: '0.9rem' }}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyPress}
              disabled={isTyping}
            />
            <button
              className="btn btn-premium p-0 rounded-circle d-flex align-items-center justify-content-center shrink-0"
              style={{ width: '38px', height: '38px' }}
              onClick={() => handleSendMessage()}
              disabled={isTyping || !inputText.trim()}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIChatbot;
