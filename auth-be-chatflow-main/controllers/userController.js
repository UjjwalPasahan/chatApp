// import express from 'express'
// import User from '../models/userModel.js'


// export const getAllUsers = async (req,res) => {
//     try {
//         const users = await User.find({},'username')
//         if(!users){
//             return res.status(409).json({msg:"no user found"})
//         }
//         return res.status(201).json({msg:users})
//     } catch (error) {
//         return res.status(501).json({msg:"Something went wrong while fetching all users"})
//     }
// }


import express from 'express';
import User from '../models/userModel.js';

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'username']
        });
        
        if (!users || users.length === 0) {
            return res.status(200).json({ msg: [] });
        }
        
        return res.status(200).json({ msg: users });
    } catch (error) {
        console.error('Get users error:', error);
        return res.status(500).json({ msg: "Something went wrong while fetching all users" });
    }
};