// import mongoose from "mongoose";


// const msgSchema = mongoose.Schema({
//    text: {
//        type: String,
//        required: true
//    },
//    sender: {
//        type: String,
//        required: true
//    },
//    receiver: {
//        type: String,
//        required: true
//    },
// },{timestamps:true});


// const conversationSchema = mongoose.Schema({
//    users: [{
//        type: String,
//        required: true
//    }],
//    msgs: [msgSchema]
// });


// const Conversation = mongoose.model('Conversation', conversationSchema);


// export default Conversation;


import { DataTypes } from 'sequelize';
import sequelize from '../db/connectToDB.js';

const Message = sequelize.define('Message', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  text: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  sender: {
    type: DataTypes.STRING,
    allowNull: false
  },
  receiver: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'messages',
  timestamps: true
});

export default Message;
