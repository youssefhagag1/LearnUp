const Chat = require("../Models/chat.model");
const User = require("../Models/user.model");
const createChat = async (studentId) => {
    try{
        const admin = await User.findOne({role : "admin"});
        if(!admin){
            throw new Error("Admin user not found");
        }
        await Chat.create({ student: studentId, admin: admin._id });
    }catch(error){
        console.error("Error creating chat:", error);
        throw error;
    }
};

exports.createChat = createChat;