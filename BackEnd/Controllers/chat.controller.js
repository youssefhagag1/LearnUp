const Chat = require("../Models/chat.model");
const Message = require("../Models/message.model");
const AppError = require("../Utils/appError");
const asyncWrapper = require("../middleware/asyncWrapper");
const {SUCCESS ,  FAIL } = require("../Utils/statusText");
const studentChat = asyncWrapper(async (req, res, next) => {

    let currentChat = await Chat.findOne({
        student: req.user.id
    }).populate("admin");

    if (!currentChat) {

        const adminId = "6a273fe0ed5583feb9687f89";

        currentChat = await Chat.create({
            student: req.user.id,
            admin: adminId
        });

        currentChat = await Chat.findById(currentChat._id)
            .populate("admin");
    }

    const messages = await Message.find({
        chatId: currentChat._id
    }).populate("sender");

    currentChat = {
        ...currentChat.toObject(),
        messages
    };

    res.json({
        status: SUCCESS,
        chat: currentChat
    });
});


const ListChats = asyncWrapper(async (req, res , next) => {
    const chats = await Chat.find({ admin: req.user.id }).populate("student");
    const chatsHasMessages = (
        await Promise.all(
            chats.map(async (chat) => {
                const hasMessages = await Message.exists({ chatId: chat._id });
                return hasMessages ? chat : null;
            })
        )
    ).filter(Boolean);
    res.json({status : SUCCESS , chats: chatsHasMessages});
})

const singleChatMessages = asyncWrapper(async (req, res , next) => {
    const chatId = req.params.chatId;
    const chatExists = await Chat.findOne({ _id: chatId, admin: req.user.id });
    if(!chatExists){
        const error = new AppError("Chat not found", 404, FAIL);
        return next(error)
    }
    const messages = await Message.find({ chatId: chatId }).populate("sender");
    res.json({status : SUCCESS , messages});
});

module.exports = {
    studentChat,
    ListChats,
    singleChatMessages
}