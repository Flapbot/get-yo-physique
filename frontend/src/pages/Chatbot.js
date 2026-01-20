import React, { useState, useEffect, useRef } from 'react';
import { chatbotAPI } from '../services/api';

const Chatbot = ({ user }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [currentStep, setCurrentStep] = useState('welcome');
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    startConversation();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const startConversation = async () => {
    setLoading(true);
    try {
      const response = await chatbotAPI.sendMessage('start', 'welcome');
      setMessages([{
        type: 'bot',
        text: response.response,
        timestamp: new Date()
      }]);
      setCurrentStep(response.nextStep);
    } catch (error) {
      setMessages([{
        type: 'bot',
        text: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const inputText = input.trim().toLowerCase();
    
    // Handle restart command
    if (inputText === 'restart' || inputText === 'start over' || inputText === 'start' || inputText === 'reset') {
      handleRestart();
      return;
    }

    const userMessage = {
      type: 'user',
      text: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const messageToSend = input.trim();
    setInput('');
    setLoading(true);

    try {
      const response = await chatbotAPI.sendMessage(messageToSend, currentStep);
      
      if (response.error) {
        throw new Error(response.error);
      }
      
      const botMessage = {
        type: 'bot',
        text: response.response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setCurrentStep(response.nextStep || currentStep);
      
      if (response.completed) {
        setCompleted(true);
      }
    } catch (error) {
      console.error('Chatbot error:', error);
      setMessages(prev => [...prev, {
        type: 'bot',
        text: error.message || 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      }]);
    } finally {
      setLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleRestart = () => {
    setMessages([]);
    setCurrentStep('welcome');
    setCompleted(false);
    startConversation();
  };

  const formatMessage = (text) => {
    return text.split('\n').map((line, idx) => (
      <React.Fragment key={idx}>
        {line}
        {idx < text.split('\n').length - 1 && <br />}
      </React.Fragment>
    ));
  };

  return (
    <div style={{ background: 'transparent', minHeight: '100vh', paddingBottom: '40px' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <div className="page-header">
          <h1>AI Fitness Assistant 🤖</h1>
          <p>Get a personalized plan based on your budget, preferences, and goals</p>
        </div>

        <div className="card" style={{ 
          height: '600px', 
          display: 'flex', 
          flexDirection: 'column',
          padding: 0,
          overflow: 'hidden'
        }}>
          {/* Chat Header */}
          <div style={{
            padding: '20px 24px',
            borderBottom: '2px solid var(--gray-100)',
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
            color: 'var(--white)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px'
              }}>
                🤖
              </div>
              <div>
                <h2 style={{ margin: 0, fontSize: '18px', color: 'var(--white)' }}>
                  Fitness AI Assistant
                </h2>
                <p style={{ margin: 0, fontSize: '12px', opacity: 0.9 }}>
                  {completed ? 'Plan completed ✓' : 'Let\'s create your plan'}
                </p>
              </div>
            </div>
          </div>

          {/* Messages Container */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '24px',
            background: 'var(--gray-50)'
          }}>
            {messages.length === 0 && !loading && (
              <div style={{ textAlign: 'center', color: 'var(--gray-500)', padding: '40px 20px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>💬</div>
                <p>Start a conversation to begin!</p>
              </div>
            )}

            {messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start',
                  marginBottom: '16px'
                }}
              >
                <div
                  style={{
                    maxWidth: '75%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius)',
                    background: msg.type === 'user' 
                      ? 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)'
                      : 'var(--white)',
                    color: msg.type === 'user' ? 'var(--white)' : 'var(--gray-800)',
                    boxShadow: 'var(--shadow)',
                    fontSize: '15px',
                    lineHeight: '1.5'
                  }}
                >
                  {formatMessage(msg.text)}
                </div>
              </div>
            ))}

            {loading && (
              <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '16px' }}>
                <div style={{
                  padding: '12px 16px',
                  borderRadius: 'var(--radius)',
                  background: 'var(--white)',
                  boxShadow: 'var(--shadow)'
                }}>
                  <span style={{ display: 'inline-block', animation: 'pulse 1.5s ease-in-out infinite' }}>
                    Thinking...
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div style={{
            padding: '20px 24px',
            borderTop: '2px solid var(--gray-100)',
            background: 'var(--white)'
          }}>
            {completed && (
              <div style={{
                marginBottom: '12px',
                padding: '12px',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '14px',
                color: 'var(--gray-700)',
                textAlign: 'center',
                border: '1px solid rgba(16, 185, 129, 0.2)'
              }}>
                ✅ Plan saved! Check your Dashboard, Workout, and Diet pages. You can continue asking questions!
              </div>
            )}
            
            <form onSubmit={handleSend} style={{ display: 'flex', gap: '12px' }}>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={completed ? "Ask me anything about fitness or type 'setup' to update plan" : "Ask me anything or start setting up your plan..."}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  border: '2px solid var(--gray-200)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '15px',
                  outline: 'none',
                  transition: 'all 0.2s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--primary)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'var(--gray-200)';
                  e.target.style.boxShadow = 'none';
                }}
                disabled={loading}
              />
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading || !input.trim()}
                style={{ minWidth: '100px' }}
              >
                {loading ? 'Sending...' : 'Send'}
              </button>
            </form>

            {completed && (
              <button
                onClick={handleRestart}
                className="btn btn-secondary"
                style={{ width: '100%', marginTop: '12px', fontSize: '14px' }}
              >
                Start New Conversation
              </button>
            )}
          </div>
        </div>

        <div className="card" style={{ marginTop: '24px' }}>
          <h3 style={{ marginBottom: '12px' }}>💡 What I can help with</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
            <div>
              <h4 style={{ marginBottom: '8px', fontSize: '16px', color: 'var(--primary)' }}>General Questions</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', color: 'var(--gray-600)' }}>
                <li style={{ padding: '4px 0' }}>• Workout advice</li>
                <li style={{ padding: '4px 0' }}>• Nutrition tips</li>
                <li style={{ padding: '4px 0' }}>• Weight management</li>
                <li style={{ padding: '4px 0' }}>• Fitness questions</li>
              </ul>
            </div>
            <div>
              <h4 style={{ marginBottom: '8px', fontSize: '16px', color: 'var(--primary)' }}>Personalized Plan</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', color: 'var(--gray-600)' }}>
                <li style={{ padding: '4px 0' }}>• Budget-based plans</li>
                <li style={{ padding: '4px 0' }}>• Dietary preferences</li>
                <li style={{ padding: '4px 0' }}>• Transformation timeline</li>
                <li style={{ padding: '4px 0' }}>• Custom meal plans</li>
              </ul>
            </div>
          </div>
          <div style={{ marginTop: '16px', padding: '12px', background: 'var(--gray-50)', borderRadius: 'var(--radius-sm)', fontSize: '14px', color: 'var(--gray-600)' }}>
            <strong>Tip:</strong> Type "setup" to create your personalized plan, or just ask me any fitness question!
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default Chatbot;

