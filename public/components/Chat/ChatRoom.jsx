import React from 'react';

const ChatRoom = ({ messages, onSendMessage }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const message = formData.get('message');
    onSendMessage(message);
  };

  return (
    <div>
      <h2>Chat Room</h2>
      <div>
        {messages.map((msg, index) => (
          <p key={index}><strong>{msg.sender}:</strong> {msg.text}</p>
        ))}
      </div>
      <form onSubmit={handleSubmit}>
        <input type="text" name="message" required />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default ChatRoom;
