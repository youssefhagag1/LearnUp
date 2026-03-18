const Message = require("../Models/message.model");
module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("joinChat", (chatId) => {
      socket.join(chatId);
      console.log(`User ${socket.id} joined chat ${chatId}`);
    });

    socket.on("sendMessage", async (data) => {
      const { chatId, sender, content } = data;

      const message = await Message.create({
        chatId: chatId,
        sender: sender,
        content: content
      });

      const populatedMessage = await message.populate("sender");

      io.to(chatId).emit("receiveMessage", populatedMessage);
    });
  });
};