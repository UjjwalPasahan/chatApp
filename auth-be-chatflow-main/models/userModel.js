// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//     username:{
//         type:String,
//         required:true,
//         unique:true,
//     },
//     password:{
//         type:String,
//         required:true
//     }
// })

// const User = mongoose.model("User",userSchema)

// export default User

import { DataTypes } from 'sequelize';
import sequelize from '../db/connectToDB.js';

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'users',
  timestamps: true
});

export default User;