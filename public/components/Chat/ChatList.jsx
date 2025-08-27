import React from 'react';

const ChatList = ({ chats, onSelectChat }) => {
  return (
    <div>
      <h2>Chat List</h2>
      <ul>
        {chats.map((chat, index) => (
          <li key={index} onClick={() => onSelectChat(chat)}>
            {chat.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChatList;
