import { useChat } from '../../../context/ChatContext';
import MessageList from './MessageList';
import MessageInput from './MessageInput';

const ChatArea = () => {
  const { selectedUser, messages } = useChat();

  console.log('🎨 ChatArea render - selectedUser:', selectedUser);
  console.log('🎨 ChatArea render - messages:', messages);
  console.log('🎨 ChatArea render - messages count:', messages?.length);

  if (!selectedUser) {
    return (
      <div className="chat-area">
        <div className="empty-state">
          <div className="empty-content">
            <svg className="empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" 
              />
            </svg>
            <p>Select a user to start chatting</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-area">
      <div className="chat-header">
        <h2>{selectedUser}</h2>
        <small>Messages: {messages?.length || 0}</small>
      </div>
      <MessageList />
      <MessageInput />
    </div>
  );
};

export default ChatArea;