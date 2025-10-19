import { createContext, useState, useContext, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import { getUsers, getMessages } from '../src/services/chatService';
import { useAuth } from './AuthContext';

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};

const CHAT_API = import.meta.env.VITE_CHAT_API_URL || 'http://localhost:5002';

export const ChatProvider = ({ children }) => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [socket, setSocket] = useState(null);
  const [loading, setLoading] = useState(false);
  const socketRef = useRef(null);

  // Initialize socket connection
  useEffect(() => {
    if (user?.username && !socketRef.current) {
      const newSocket = io(CHAT_API, {
        query: { username: user.username }
      });

      newSocket.on('connect', () => {
        console.log('Socket connected');
      });

      socketRef.current = newSocket;
      setSocket(newSocket);
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.close();
        socketRef.current = null;
      }
    };
  }, [user]);

  // Handle incoming messages - separate effect that depends on selectedUser
  useEffect(() => {
    if (!socketRef.current || !selectedUser || !user?.username) return;

    const handleIncomingMessage = (msg) => {
      // Only add message if it's relevant to current conversation
      if (
        (msg.sender === selectedUser && msg.receiver === user.username) ||
        (msg.sender === user.username && msg.receiver === selectedUser)
      ) {
        setMessages((prev) => {
          // Check if message already exists to avoid duplicates
          const messageExists = prev.some(
            (m) => m.text === msg.text && 
                   m.sender === msg.sender && 
                   m.receiver === msg.receiver &&
                   Math.abs(new Date(m.timestamp || 0) - new Date(msg.timestamp || 0)) < 1000
          );
          
          if (messageExists) return prev;
          return [...prev, msg];
        });
      }
    };

    socketRef.current.on('chat msg', handleIncomingMessage);

    return () => {
      if (socketRef.current) {
        socketRef.current.off('chat msg', handleIncomingMessage);
      }
    };
  }, [selectedUser, user]);

  // Fetch users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data.msg || []);
    } catch (err) {
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch messages for selected user
  const fetchMessages = async (otherUser) => {
    if (!user?.username || !otherUser) {
      console.log('Cannot fetch messages: missing user or otherUser');
      return;
    }
    
    try {
      setLoading(true);
      console.log('Fetching messages for:', user.username, 'and', otherUser);
      const data = await getMessages(user.username, otherUser);
      console.log('Fetched messages:', data);
      setMessages(data || []);
    } catch (err) {
      console.error('Error fetching messages:', err);
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  // Select user and load messages
  const selectUser = async (username) => {
    setSelectedUser(username);
    await fetchMessages(username);
  };

  // Send message
  const sendMessage = (text) => {
    if (!text.trim() || !selectedUser || !socket || !user?.username) return;

    const messageData = {
      text,
      sender: user.username,
      receiver: selectedUser,
      timestamp: new Date().toISOString()
    };

    socket.emit('chat msg', messageData);
    
    // Add message to local state immediately for better UX
    setMessages((prev) => [...prev, messageData]);
  };

  const value = {
    users,
    selectedUser,
    messages,
    loading,
    fetchUsers,
    selectUser,
    sendMessage
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};