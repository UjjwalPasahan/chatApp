import { useState } from 'react';
import { useChat } from '../../../context/ChatContext';

const MessageInput = () => {
  const [message, setMessage] = useState('');
  const { sendMessage, selectedUser } = useChat();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      sendMessage(message);
      setMessage('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="message-input-form">
      <div className="input-group">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={selectedUser ? "Type a message..." : "Select a user first"}
          className="message-input"
          disabled={!selectedUser}
        />
        <button 
          type="submit" 
          className="btn-send"
          disabled={!selectedUser || !message.trim()}
        >
          Send
        </button>
      </div>
    </form>
  );
};

export default MessageInput;