import React, { useEffect, useRef, useState } from "react";
import { Modal } from "react-bootstrap";
import ResumeChat from "../../ResumeInterview/ResumeChat";

const ResumeVideoPlayer = (props) => {
  const [playQuestion, setPlayQuestion] = useState(false);
  const [currentQuestionIndex, setCurrentQuestion] = useState('');
  const isPlay = useRef(true);
  const [voices, setVoices] = useState([]);

  const synth = window.speechSynthesis;

  useEffect(() => {
    const populateVoices = () => {
      const synthVoices = synth.getVoices();
      setVoices(synthVoices.find(voice => voice.name === "Microsoft David - English (United States)"));
    };
    if (synth.onvoiceschanged !== undefined) {
      populateVoices();
      synth.onvoiceschanged = populateVoices;
    }
    return () => {
      synth.onvoiceschanged = null;
    };
  }, [synth]);

  return (
    <>
      <Modal {...props} className="notes-modal" centered size="lg">
        <Modal.Header>
          <div className="d-flex justify-content-between">

            <Modal.Title id="contained-modal-title-vcenter">
              Resume Interview Recordings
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

        <div style={{ maxHeight: "600px", overflowY: "scroll", textAlign: "start" }}>

          {(props?.videoData || [])?.map((item, index) => <ResumeChat item={item} voices={voices} isPlay={isPlay} name={"AI"} setPlayQuestion={setPlayQuestion} playQuestion={playQuestion} currentQuestionIndex={currentQuestionIndex} index={index} setCurrentQuestion={setCurrentQuestion} />)}

        </div>

      </Modal>
    </>
  );
};

export default ResumeVideoPlayer;
