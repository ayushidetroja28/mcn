import React, { useState } from "react";
import { Button, Modal } from "react-bootstrap";
import ReactPlayer from "react-player";


const MockVideoPlayer = (props) => {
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
            <div className="d-flex flex-column">
              {props?.url?.length !== 0 && props?.url?.map((item, index) => index < 10 && <div className="d-flex">
                <div style={{ marginRight: "10px", marginTop: "10px" }}>{index + 1}</div>
                <ReactPlayer
                  key={index}
                  url={item?.answer}
                  playing={false}
                  width="100%"
                  height={300}
                  on
                  controls={true}
                  style={{ margin: "10px" }}
                />
              </div>)}
            </div>

          </p>
        </div>

      </Modal>
    </>
  );
};

export default MockVideoPlayer;
