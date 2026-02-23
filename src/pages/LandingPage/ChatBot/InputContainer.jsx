import React, { useState } from 'react';

const InputContainer = ({ onSendMessage, isProcessing }) => {
    const [inputText, setInputText] = useState('');

    const handleSend = () => {
        isProcessing.current = true;
        onSendMessage(inputText);
        setInputText('');
    };

    return (
        <div className="chat-input">
            {/* <span className="attach-btn">📎</span> */}
            <input type="text" className="input-field" placeholder="Reply..." rows={1}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                    }
                }} />
            <button className="send-btn" onClick={handleSend}>➤</button>
        </div>
        // <div className="d-flex align-items-center " style={{ backgroundColor: "00000000" }}>
        //     <input
        //         className="form-control me-1 rounded rounded-5"
        //         placeholder={`💬 Hi!`}
        //         rows={1}
        //         value={inputText}
        //         onChange={(e) => setInputText(e.target.value)}
        //         onKeyDown={(e) => {
        //             if (e.key === 'Enter' && !e.shiftKey) {
        //                 e.preventDefault();
        //                 handleSend();
        //             }
        //         }}
        //     />
        //     <button
        //         onClick={handleSend}
        //         className={`btn btn-primary rounded rounded-5 ${isProcessing.current ? 'disabled' : ''}`}
        //     >
        //         {isProcessing.current ? 'Sending...' : 'Send'}
        //     </button>
        // </div>
    );
};



export default InputContainer;
