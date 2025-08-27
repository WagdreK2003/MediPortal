import React from 'react';
import ChatRoom from '../components/Chat/ChatRoom';

const ChatPage = ({ messages, onSendMessage }) => {
  return (
    <div>
      <h1>Chat</h1>
      <ChatRoom messages={messages} onSendMessage={onSendMessage} />
    </div>
  );
};

export default ChatPage;
