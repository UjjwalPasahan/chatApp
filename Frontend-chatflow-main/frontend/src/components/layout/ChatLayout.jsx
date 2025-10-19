import Sidebar from '../Chat/Sidebar';
import ChatArea from '../Chat/ChatArea';

const ChatLayout = () => {
  return (
    <div className="chat-container">
      <Sidebar />
      <ChatArea />
    </div>
  );
};

export default ChatLayout;