import React, { useState } from 'react';
import axios from 'axios';

export default function ChatApp() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! How can I help you with your job application today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = { sender: 'user', text: input };
    setMessages((msgs) => [...msgs, userMsg]);
    setLoading(true);
    try {
      const res = await axios.post('/chatbot/message', { message: input });
      setMessages((msgs) => [...msgs, { sender: 'bot', text: res.data.response }]);
    } catch (err) {
      setMessages((msgs) => [...msgs, { sender: 'bot', text: 'Sorry, something went wrong.' }]);
    }
    setInput('');
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', fontFamily: 'sans-serif', border: '1px solid #eee', borderRadius: 8, boxShadow: '0 2px 8px #eee', padding: 24 }}>
      <h2>Job Application Chatbot</h2>
      <div style={{ minHeight: 200, marginBottom: 16 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ textAlign: msg.sender === 'user' ? 'right' : 'left', margin: '8px 0' }}>
            <span style={{ background: msg.sender === 'user' ? '#d1e7dd' : '#f8d7da', padding: '8px 12px', borderRadius: 16, display: 'inline-block' }}>{msg.text}</span>
          </div>
        ))}
        {loading && <div style={{ color: '#888' }}>Bot is typing...</div>}
      </div>
      <form onSubmit={sendMessage} style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type your message..."
          style={{ flex: 1, padding: 8, borderRadius: 8, border: '1px solid #ccc' }}
          disabled={loading}
        />
        <button type="submit" disabled={loading || !input.trim()} style={{ padding: '8px 16px', borderRadius: 8, background: '#0d6efd', color: '#fff', border: 'none' }}>
          Send
        </button>
      </form>
    </div>
  );
}
