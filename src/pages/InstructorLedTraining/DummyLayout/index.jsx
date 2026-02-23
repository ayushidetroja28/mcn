import React, { useState } from 'react'
import './index.scss';
import { CHAT_BTN, CloseIcon, MUTE_BTN, SHARE_BTN, UNMUTE_BTN, VIDEO_BTN, VIDEO_OFF_BTN, SEND_BTN } from '../../../assets';
import { FaCopy } from 'react-icons/fa';

const DummyLayout = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(true);
    const [isChatOpen, setIsChatOpen] = useState(false);

    const handleClosePopup = () => {
        setIsPopupOpen(false);
    };

    const handleChatToggle = () => {
        setIsChatOpen(!isChatOpen);
    };
    return (
        <div className='dummy-layout'>
            <div className="meet-container">
                <div className={`video-area ${isChatOpen ? 'shifted' : ''}`}>
                    <div className="video-placeholder"></div>
                    {isPopupOpen && <div className="meeting-popup">
                        <div className='d-flex justify-content-between'>
                            <span>Your meeting's ready</span>
                            <img src={CloseIcon} height={24} onClick={() => handleClosePopup()} />
                        </div>
                        <p>Share this meeting link with others that you want in the meeting</p>
                        <div className='p-2 d-flex gap-2 justify-content-between my-3 rounded rounded-1' style={{ background: "#f1f3f4" }}>
                            <div style={{ fontSize: "13px", color: "#555", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>meet.google.com/xdv-evsk-mqb</div> <FaCopy size={24} color='#9e9e9e' className='cursor-pointer' onClick={() => navigator.clipboard.writeText("skjdbkfjfs")} />
                        </div>
                    </div>}
                </div>
                <div className="control-bar">
                    <button className="mic-btn d-flex justify-content-center">
                        <img src={MUTE_BTN} height={22} />
                    </button>
                    <button className="cam-btn"></button>
                    <button className="screen-share-btn"></button>
                    <button className="chat-btn" onClick={handleChatToggle}>
                        <img src={CHAT_BTN} height={22} />
                    </button>
                    <button className="leave-btn">Leave</button>
                </div>

                {isChatOpen && (
                    <div className="chat-window">

                        <div className='d-flex justify-content-between gap-3 px-4 py-3 border-bottom' >
                            <div className="">Chat Window</div>
                            <img src={CloseIcon} height={20} onClick={() => handleChatToggle()} />
                        </div>
                        <div className="chat-content">
                            <div className='chat-message'>
                                <div className='py-1'>
                                    <div className='d-flex gap-2'>
                                        <div className='name'>
                                            Ayushi
                                        </div>
                                        <div className='time'>
                                            13:27
                                        </div>
                                    </div>
                                    <div className='msg'>
                                        Hello All,
                                    </div>
                                </div>
                                <div className='py-1'>
                                    <div className='d-flex gap-2'>
                                        <div className='name'>
                                            Ayushi
                                        </div>
                                        <div className='time'>
                                            13:27
                                        </div>
                                    </div>
                                    <div className='msg'>
                                        Hello All,
                                    </div>
                                </div>
                                <div className='py-1'>
                                    <div className='d-flex gap-2'>
                                        <div className='name'>
                                            Ayushi
                                        </div>
                                        <div className='time'>
                                            13:27
                                        </div>
                                    </div>
                                    <div className='msg'>
                                        Hello All,
                                    </div>
                                </div>
                            </div>

                            <div className='chat-bottom w-100 border-top'>
                                <div className="d-flex align-items-center bg-white  w-100">
                                    <div className='border border-1 rounded rounded-5 d-flex justify-content-between py-2 px-3 w-100'>
                                        <input
                                            className=""
                                            placeholder={`💬 Send a message`}
                                        // value={inputText}
                                        // onChange={(e) => setInputText(e.target.value)}
                                        // onKeyDown={(e) => {
                                        //     if (e.key === 'Enter' && !e.shiftKey) {
                                        //         e.preventDefault();
                                        //         handleSend();
                                        //     }
                                        // }}
                                        />
                                        <div className='my-auto'>
                                            <img src={SEND_BTN} height={16} className='cursor-pointer' />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                )}
            </div>
        </div>
    )
}

export default DummyLayout