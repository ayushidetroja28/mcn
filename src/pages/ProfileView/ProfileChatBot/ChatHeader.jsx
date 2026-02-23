import React from 'react';

const ChatHeader = ({ title }) => (
    <div className="bg-primary text-white p-3 rounded-top">
        <h1 className="h5 m-0">{title}</h1>
    </div>
);

export default ChatHeader;