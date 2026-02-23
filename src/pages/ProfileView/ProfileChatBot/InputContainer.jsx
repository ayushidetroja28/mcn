import React, { useState } from 'react';

const InputContainer = ({ onSendMessage, isProcessing }) => {
    const [inputText, setInputText] = useState('');

    const handleSend = () => {
        onSendMessage(inputText);
        setInputText('');
    };

    return (
        <div className="d-flex align-items-center p-3 bg-white border-top">
            <textarea
                className="form-control me-2 rounded rounded-5"
                placeholder={`💬 Hi! I’m your assistant. Let’s build your profile.`}
                rows={1}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                    }
                }}
            />
            <button
                onClick={handleSend}
                className={`btn btn-primary rounded rounded-5 ${isProcessing ? 'disabled' : ''}`}
            >
                {isProcessing ? 'Sending...' : 'Send'}
            </button>
        </div>
    );
};

export default InputContainer;
