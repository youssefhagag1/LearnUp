import React, {useEffect, useRef, useState } from 'react'
import styles from "../styles/HelpAndSupport.module.css"
import { useDispatch, useSelector } from 'react-redux';
import { Col, Row } from 'react-bootstrap';
import { getAdminChatMessages, getAdminChats } from '../../../rtk/slices/chat-slice';
import { fetchProfile } from '../../../rtk/slices/profile-slice';
import {socket} from "../../../shared/socket"
import { Placeholder } from 'react-bootstrap';

function HelpAndSupport() {
const {user} = useSelector(state => state.profile);
const {adminChats , adminChatMessages} = useSelector(state => state.chat);
const [message, setMessage] = useState("");
const [messages, setMessages] = useState([]);
const [selectedChat, setSelectedChat] = useState(null);
const messagesContainerRef = useRef(null);
const dispatch = useDispatch();
const currentUserId = user?.id || user?._id;

useEffect(() => {
  dispatch(fetchProfile())
  dispatch(getAdminChats())
  setSelectedChat(null)
  setMessages([])
} ,[dispatch])

useEffect(() => {
    if(selectedChat){
        socket.emit("joinChat", selectedChat);
    dispatch(getAdminChatMessages({ chatId: selectedChat }))
    }
}, [dispatch, selectedChat])

useEffect(() => {
  if(selectedChat && adminChatMessages){
        setMessages(adminChatMessages);
  } else {
    setMessages([]);
    }
}, [adminChatMessages, selectedChat])

useEffect(() => {
      socket.on("receiveMessage", (newMessage) => {
        setMessages((prevMessages) => [...prevMessages, newMessage]);
      });
      return () => {
        socket.off("receiveMessage");
      };
    }, []);

useEffect(() => {
  if (selectedChat && messagesContainerRef.current) {
    messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
  }
}, [messages, selectedChat]);

    const handleSendMessage = () => {
      if (message.trim() && selectedChat && currentUserId) {
        socket.emit("sendMessage", { chatId: selectedChat, sender : currentUserId , content: message });
        setMessage("");
      }
    };



if(!user  || !adminChats){
  return (
    <div className={styles.helpSupportPage}>
      <Row className={styles.layoutRow}>
        <Col md={3}>
          <div className={styles.chatList}>
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className={styles.chatItem}>
                <div className={styles.chatButton}>
                  <Placeholder animation="glow" className='w-100 d-flex align-items-center gap-2 mb-0'>
                    <Placeholder xs={2} style={{ height: "32px" ,width : "32px", borderRadius: "50%" }} />
                    <Placeholder xs={8} />
                  </Placeholder>
                </div>
              </div>
            ))}
          </div>
        </Col>
        <Col md={9}>
          <div className={styles.chatPanel}>
            <div className={styles.messages}>
              {Array.from({ length: 16 }).map((_, index) => (
                <Placeholder key={index} animation="glow" className='mb-2'>
                  <Placeholder xs={index % 2 === 0 ? 6 : 8} />
                </Placeholder>
              ))}
            </div>
            <div className={styles.inputBar}>
              <Placeholder animation="glow" className='w-100 d-flex align-items-center gap-2 mb-0 px-2'>
                <Placeholder xs={10} style={{ height: "36px" }} />
                <Placeholder xs={2} style={{ height: "36px" }} />
              </Placeholder>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  )
}

  return (
    <div className={styles.helpSupportPage}>
        <Row className={styles.layoutRow}>
            <Col md={3}>
              <div className={styles.chatList}>
                {
                    adminChats.length === 0 && (
                      <p className='text-muted m-0 p-2'>No chats available.</p>
                    )
                }
                {
                    adminChats.map((chat, index) => (
                        <div key={chat._id} className={styles.chatItem}>
                            <button
                              className={`${styles.chatButton} ${selectedChat === chat._id ? styles.chatButtonActive : ""}`}
                              onClick={() => setSelectedChat(chat._id)}
                            >
                          <img src={chat?.student?.avatar} alt="" />
                          <p>{chat?.student?.full_name}</p>
                            </button>
                        </div>
                    ))
                }
              </div>
            </Col>
            <Col md={9}>
                <div className={styles.chatPanel}>
                  <div ref={messagesContainerRef} className={styles.messages}>
                        {
                          !selectedChat && (
                            <p className='text-muted text-center m-auto'>Select a chat to view messages.</p>
                          )
                        }
                        {
                          messages.map((msg, index) => {
                            const senderId = msg?.sender?.id || msg?.sender?._id || msg?.sender;
                            const isCurrentUser = String(senderId) === String(currentUserId);
                            return isCurrentUser ? (
                                
                              <div key={msg._id} className={styles.myMsg}>
                                <p>{msg.content}</p>
                                <img src={msg.sender?.avatar} alt="" />
                              </div>
                            ) : (
                              <div key={msg._id || index} className={styles.otherMsg}>
                                <img src={msg.sender?.avatar} alt="" />
                                <p>{msg.content}</p>
                              </div>
                            );
                          })
                        }
                
                  </div>
                  <div className={styles.inputBar}>
                    <input
                      className={styles.messageInput}
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      disabled={!selectedChat}
                      placeholder="Type your message..."
                    />
                    <button className={styles.sendButton} onClick={handleSendMessage} disabled={!selectedChat}>
                      Send
                    </button>
                  </div>
                </div>
            </Col>
        </Row>
      
    </div>
  )
}

export default HelpAndSupport
