// import Conversation from "../models/chatMsgs.js";

// export const addMsgToConversation = async (participants, msg) => {
//    try {
//        // Find conversation by participants
//        let conversation = await Conversation.findOne(
//                                    { users: { $all: participants } });

//        // If conversation doesn't exist, create a new one
//        if (!conversation) {
//            conversation = await Conversation.create({ users: participants });
//        }
//        // Add msg to the conversation
//        conversation.msgs.push(msg);
//        await conversation.save();
//    } catch (error) {
//        console.log('Error adding message to conversation: ' + error.message);
//    }
// };

// // export const getMsgsForConversation = async (req, res) => {

// //     try {
// //         const { sender, receiver } = req.query;
        
// //         if (!sender || !receiver) {
// //             return res.status(400).json({ error: 'Sender and receiver are required' });
// //         }
        
// //         console.log('Fetching messages for:', sender, 'and', receiver);
        
// //         const participants = [sender, receiver];
        
// //         // Find conversation by participants
// //         const conversation = await Conversation.findOne({ users: { $all: participants } });
        
// //         if (!conversation) {
// //             console.log('Conversation not found, returning empty array');
// //             return res.status(200).json([]);
// //         }
        
// //         console.log('Found conversation with', conversation.msgs.length, 'messages');
// //         return res.status(200).json(conversation.msgs);
// //     } catch (error) {
// //         console.log('Error fetching messages:', error);
// //         res.status(500).json({ error: 'Server error' });
// //     }
// // };

// export const getMsgsForConversation = async (req, res) => {
//     try {
//         const { sender, receiver } = req.query;
        
//         if (!sender || !receiver) {
//             return res.status(400).json({ error: 'Sender and receiver are required' });
//         }
        
//         console.log('Fetching messages for:', sender, 'and', receiver);
        
//         const participants = [sender, receiver];
        
//         // Find conversation by participants
//         const conversation = await Conversation.findOne({ users: { $all: participants } });
        
//         if (!conversation) {
//             console.log('Conversation not found, returning empty array');
//             return res.status(200).json([]);
//         }
        
//         console.log('Found conversation with', conversation.msgs.length, 'messages');
//         console.log('Returning messages:', JSON.stringify(conversation.msgs)); // ADD THIS LINE
//         return res.status(200).json(conversation.msgs);
//     } catch (error) {
//         console.log('Error fetching messages:', error);
//         res.status(500).json({ error: 'Server error' });
//     }
// };


import Message from '../models/chatMsgs.js';
import { Op } from 'sequelize';

export const addMsgToConversation = async (participants, msg) => {
    try {
        await Message.create({
            text: msg.text,
            sender: msg.sender,
            receiver: msg.receiver
        });
        console.log('✅ Message saved to database');
    } catch (error) {
        console.error('❌ Error adding message:', error.message);
    }
};

export const getMsgsForConversation = async (req, res) => {
    try {
        const { sender, receiver } = req.query;
        
        if (!sender || !receiver) {
            return res.status(400).json({ error: 'Sender and receiver are required' });
        }
        
        console.log('📥 Fetching messages for:', sender, 'and', receiver);
        
        // Find all messages between two users
        const messages = await Message.findAll({
            where: {
                [Op.or]: [
                    { sender: sender, receiver: receiver },
                    { sender: receiver, receiver: sender }
                ]
            },
            order: [['createdAt', 'ASC']],
            raw: true
        });
        
        console.log(`✅ Found ${messages.length} messages`);
        return res.status(200).json(messages);
    } catch (error) {
        console.error('❌ Error fetching messages:', error);
        res.status(500).json({ error: 'Server error' });
    }
};