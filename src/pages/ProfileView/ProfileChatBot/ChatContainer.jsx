import React from 'react';

const ChatContainer = ({ messages }) => (
    <div
        className="p-3 bg-light overflow-auto rounded rounded-3"
        style={{ height: '400px', border: '1px solid #dee2e6' }}
    >
        {messages.map((msg, index) => (
            <div
                key={index}
                className={`mb-3 p-2 rounded ${msg.sender === 'user'
                    ? 'profile-bot-chat-right bg-primary text-white text-end ms-auto'
                    : msg.sender === 'agent'
                        ? 'profile-bot-chat-left bg-white text-dark text-start me-auto'
                        : 'bg-warning text-dark text-start me-auto'
                    }`}
                style={{ maxWidth: '75%' }}
            >
                {msg.text}
            </div>
        ))}
    </div>
);

export default ChatContainer;
