import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import ChatContainer from './ChatContainer';
import InputContainer from './InputContainer';
import { chatBotAPI, getChatBotAPI } from '../../../services/slices/authSlice';
import { Loader } from '../../../components';
import './index.scss';

const ChatBot = ({ onClose }) => {
    const [messages, setMessages] = useState([]);
    const isProcessing = useRef(false);
    const dispatch = useDispatch();
    const session_id = useRef(localStorage.getItem("session_id") || "");

    useEffect(() => {
        if (localStorage.getItem("session_id")) {
            isProcessing.current = true;
            dispatch(getChatBotAPI({
                "action": "get_messages",
                "session_id": localStorage.getItem("session_id")
            })).then((res) => {
                isProcessing.current = false;
                console.log("-------get get-------", res);
                if (res?.status === 200) {
                    res?.data?.map((item) => {
                        setMessages((prev) => [...prev, { sender: 'user', text: item?.user_message }]);
                        setMessages((prev) => [...prev, { sender: 'agent', text: item?.bot_response }]);
                    })
                    if (res?.data?.length === 0) {
                        sendFirstMessage("Hi");
                    }
                }

            })
        } else {
            sendFirstMessage("Hi");
        }
    }, [])



    const sendFirstMessage = async (text) => {
        if (!text.trim()) return;
        isProcessing.current = true;
        // Proceed with API call for battery-related queries
        setMessages((prev) => [...prev, { sender: 'user', text }]);
        try {
            dispatch(chatBotAPI({
                "query": text
            })).then((res) => {
                let agentResponse = '';
                if (res?.status === 200) {
                    agentResponse = res?.data?.response;
                    session_id.current = res?.data?.session_id;
                    localStorage.setItem("session_id", res?.data?.session_id)
                    // if (!session_id.current) {
                    // }
                }

                if (!agentResponse) throw new Error('No valid response from agent');

                setMessages((prev) => [...prev, { sender: 'agent', text: agentResponse }]);
                isProcessing.current = false;
            })


        } catch (error) {
            setMessages((prev) => [...prev, { sender: 'system', text: `Error: ${error.message}` }]);
            isProcessing.current = false;
        } finally {
            isProcessing.current = false;
        }
    };
    const sendMessage = async (text) => {
        if (!text.trim()) return;

        // Proceed with API call for battery-related queries
        isProcessing.current = true;
        setMessages((prev) => [...prev, { sender: 'user', text }]);
        try {
            dispatch(chatBotAPI({
                "query": text,
                "session_id": session_id.current
            })).then((res) => {
                let agentResponse = '';
                if (res?.status === 200) {
                    agentResponse = res?.data?.response;
                    // session_id.current = res?.data?.session_id;
                }

                if (!agentResponse) throw new Error('No valid response from agent');

                setMessages((prev) => [...prev, { sender: 'agent', text: agentResponse }]);
                isProcessing.current = false;
            })


        } catch (error) {
            setMessages((prev) => [...prev, { sender: 'system', text: `Error: ${error.message}` }]);
            isProcessing.current = false;
        } finally {
            isProcessing.current = false;
        }
    };

    return (
        <div className="d-flex justify-content-center landing-page-chatbot">
            {isProcessing.current && <Loader />}
            <div className="w-100 d-flex justify-content-between flex-column">
                <div className="chat-container">
                    <div className="header" style={{ paddingRight: "20px", paddingLeft: "20px", paddingTop: "10px", paddingBottom: "10px" }}>
                        <div className="d-flex justify-content-between">
                            <div className="logoWrapper">
                                <span className="myCareerNext cursor-pointer">
                                    <span className="my-text text-primary">my</span>
                                    <span className="career-text text-warning">CareerNext</span>
                                </span>
                            </div>
                            <div className="close" id="UncontrolledPopover" onClick={onClose}
                            >&times;</div>

                        </div>
                        <h5 className='mt-2 text-start'>MycareerNext Assistant</h5>
                        <p className='text-start text-white mb-0'>A live chat interface that allows for seamless, natural communication.</p>
                    </div>

                </div>
                <ChatContainer messages={messages} />
                <InputContainer onSendMessage={sendMessage} isProcessing={isProcessing} />
            </div>
        </div>
    );
};

export default ChatBot;