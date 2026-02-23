import React from 'react';

const ChatContainer = ({ messages }) => (
    <div
        className="chat-body"
        style={{ height: '300px' }}
    >
        {messages.map((msg, index) => (

            <>
                {msg.sender !== 'user' && <div className="timestamp">Assistant</div>}
                <div key={index} className={`message-group ${msg.sender === 'user' ? 'user' : 'assistant'}`}>
                    {/* <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Assistant" className="avatar" /> */}
                    <div className={`message ${msg.sender === 'user' ? 'sent' : 'received'}`} style={{ maxWidth: '75%' }}>
                        {msg.text}
                    </div>
                </div>
            </>

        ))}
    </div>
);



// <div className="chat-body">
//     <div className="message-group assistant">
//         <div className="message received">
//             Hello, how are you doing?
//             <div className="timestamp">08:15 AM</div>
//         </div>
//     </div>

//     <div className="message-group assistant">
//         <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Assistant" className="avatar" />
//         <div className="message received">
//             I'm doing well, thank you! How can I help you today?
//             <div className="timestamp">08:16 AM</div>
//         </div>
//     </div>

//     <div className="message-group user">
//         <div className="message sent">
//             I have a question about the return policy for a product I purchased.
//             <div className="timestamp">Just Now</div>
//         </div>
//     </div>

// </div>

export default ChatContainer;
