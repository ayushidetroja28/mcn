import React, { useState } from "react";
import { Button, Modal } from "react-bootstrap";
import ReactPlayer from "react-player";


const VideoPlayer = (props) => {
  const [playing, setPlaying] = useState(true);
  console.log("------url------", props.url);
  return (
    <>
      <Modal {...props} className="notes-modal" centered size="lg">
        <Modal.Header>
          <div className="d-flex justify-content-between">

            <Modal.Title id="contained-modal-title-vcenter">
              Recordings
            </Modal.Title>
            <div className="mt-auto">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={props.onHide}
              ></button>
            </div>
          </div>
        </Modal.Header>

        <div>
          <p className="text-start mx-2">
            <div className="d-flex">
              {props?.url?.length !== 0 && props?.url?.map((item, index) => <ReactPlayer
                key={index}
                url={item}
                playing={playing}
                width="100%"
                height={210}
                on
                controls={true}
                style={{ margin: "10px" }}
              />)}
            </div>

          </p>
        </div>

      </Modal>
    </>
  );
};

export default VideoPlayer;
