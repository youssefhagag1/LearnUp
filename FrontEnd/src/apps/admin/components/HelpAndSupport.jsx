import React, {useEffect, useState } from 'react'
import styles from "../styles/HelpAndSupport.module.css"
import { useDispatch, useSelector } from 'react-redux';
import { Col, Row } from 'react-bootstrap';
import { getAdminChatMessages, getAdminChats } from '../../../rtk/slices/chat-slice';
import { fetchProfile } from '../../../rtk/slices/profile-slice';
import {socket} from "../../../shared/socket"

function HelpAndSupport() {
const {user} = useSelector(state => state.profile);
const {adminChats , adminChatMessages} = useSelector(state => state.chat);
const [message, setMessage] = useState("");
const [messages, setMessages] = useState([]);
const [selectedChat, setSelectedChat] = useState(null);
const dispatch = useDispatch();
const currentUserId = user?._id || user?.id;

useEffect(() => {
  dispatch(fetchProfile())
  dispatch(getAdminChats())
} ,[dispatch])

useEffect(() => {
    if(selectedChat){
        socket.emit("joinChat", selectedChat);
    dispatch(getAdminChatMessages({ chatId: selectedChat }))
    }
}, [dispatch, selectedChat])

useEffect(() => {
    if(adminChatMessages){
        setMessages(adminChatMessages);
    }
}, [adminChatMessages])

useEffect(() => {
      socket.on("receiveMessage", (newMessage) => {
        setMessages((prevMessages) => [...prevMessages, newMessage]);
      });
      return () => {
        socket.off("receiveMessage");
      };
    }, []);

    const handleSendMessage = () => {
      if (message.trim() && selectedChat && currentUserId) {
        socket.emit("sendMessage", { chatId: selectedChat, sender : currentUserId , content: message });
        setMessage("");
      }
    };



if(!user  || !adminChats){ return <div>Loading...</div>} 

  return (
    <div>
        <Row>
            <Col md={3}>
                {
                    adminChats.map((chat, index) => (
                        <div key={chat._id} className={styles.chatItem}>
                            <button onClick={() => setSelectedChat(chat._id)}>
                          <img src={chat?.student?.avatar || ""} alt="" />
                          <p>{chat?.student?.full_name || `Student ${index + 1}`}</p>
                            </button>
                        </div>
                    ))
                }
            </Col>
            <Col md={9}>
                <div className={styles.messages}>
                        {
                          messages.map((msg, index) => {
                            const senderId = msg?.sender?._id || msg?.sender?.id || msg?.sender;
                            const senderAvatar = typeof msg?.sender === "object" ? msg.sender?.avatar : "";

                            return senderId === currentUserId ? (
                              <div key={msg._id} className={styles.myMsg}>
                                <img src={senderAvatar} alt="" />
                                <p>{msg.content}</p>
                              </div>
                            ) : (
                              <div key={msg._id || index} className={styles.otherMsg}>
                                <p>{msg.content}</p>
                                <img src={senderAvatar} alt="" />
                              </div>
                            );
                          })
                        }
                
                      </div>
                      <div >
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
        />
        <button onClick={handleSendMessage}>
          Send
        </button>
      </div>
            </Col>
        </Row>
      
    </div>
  )
}

export default HelpAndSupport
