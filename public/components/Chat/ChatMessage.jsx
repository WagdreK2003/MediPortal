import React from 'react';

const ChatMessage = ({ message }) => {
  return (
    <div>
      <p><strong>{message.sender}:</strong> {message.text}</p>
    </div>
  );
};

export default ChatMessage;
