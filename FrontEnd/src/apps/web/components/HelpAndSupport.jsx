import React, { useEffect, useRef, useState } from 'react'
import {socket} from "../../../shared/socket"
import { useDispatch, useSelector } from 'react-redux';
import { getStudentChat } from '../../../rtk/slices/chat-slice';
import { fetchProfile } from '../../../rtk/slices/profile-slice';
import styles from "../styles/HelpAndSupport.module.css"
function HelpAndSupport() {
  const {user} = useSelector(state => state.profile);
  const {studentChat} = useSelector(state => state.chat);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const messagesContainerRef = useRef(null);
    const dispatch = useDispatch();
    useEffect(() => {
      dispatch(fetchProfile())
      dispatch(getStudentChat())
    } ,[])
    useEffect(() => {
      if (studentChat) {
        setMessages(studentChat.messages);
        socket.emit("joinChat", studentChat._id);
      }
    }, [studentChat]);

     useEffect(() => {
      socket.on("receiveMessage", (newMessage) => {
        setMessages((prevMessages) => [...prevMessages, newMessage]);
      });
      return () => {
        socket.off("receiveMessage");
      };
    }, []);

    useEffect(() => {
      if (messagesContainerRef.current) {
        messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
      }
    }, [messages]);

    const handleSendMessage = () => {
      if (message.trim() && studentChat && user) {
        socket.emit("sendMessage", { chatId: studentChat._id, sender : user.id , content: message });
        setMessage("");
      }
    };

  return (
    <div className={styles.helpSupportPage}>
      <div className={styles.chatPanel}>
      <div ref={messagesContainerRef} className={styles.messages}>
        {
          messages.map((msg) => (
            msg.sender.id === user.id ? (
              <div key={msg._id} className={styles.myMsg}>
                <p>{msg.content}</p>
                <img src={msg.sender.avatar} alt="" />
              </div>
            ) : (
              <div key={msg._id} className={styles.otherMsg}>
                <img src={msg.sender.avatar} alt="" />
                <p>{msg.content}</p>
              </div>
          )
          )
        )
        }

      </div>

      <div className={styles.inputBar}>
        <input
          className={styles.messageInput}
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
        />
        <button className={styles.sendButton} onClick={handleSendMessage}>
          Send
        </button>
      </div>
      </div>

    </div>
  )
}

export default HelpAndSupport
