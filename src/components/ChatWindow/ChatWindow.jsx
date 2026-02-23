import React, { useState } from "react";
import { HiChatAlt2 } from "react-icons/hi";
import "./ChatWindow.styles.scss";
import { PopoverBody, PopoverHeader, UncontrolledPopover } from "reactstrap";

const ChatWindow = ({ url }) => {

  const [isWindowOpen, setIsWindowOpen] = useState(false);

  const handleOpenWindow = () => {
    setIsWindowOpen(true);
  };

  const handleCloseWindow = () => {
    setIsWindowOpen(false);
  };
  return (
    <>
      <div className="chat-bottom">
        <div className="fixed-bottom">
          <div className="d-flex justify-content-end p-2">
            <div id="UncontrolledPopover" className="chat-now-btn" onClick={handleOpenWindow}>
              <HiChatAlt2 color="white" size={16} className="my-auto" /><div className="ms-2">CHAT NOW</div>
            </div>
          </div>

          <UncontrolledPopover
            placement="bottom"
            target="UncontrolledPopover"
          >
            {/* <PopoverHeader>
            Popover Title
          </PopoverHeader> */}
            <PopoverBody>
              <iframe
                src={url ? url : "https://udify.app/chatbot/JjVSQSnFlWWDEwxk"}
                style={{ width: "350px", height: "500px", minHeight: "500px" }}
                frameborder="0"
                allow="microphone">
              </iframe>
            </PopoverBody>
          </UncontrolledPopover>
        </div>
      </div>
    </>
  );
};

export default ChatWindow;
