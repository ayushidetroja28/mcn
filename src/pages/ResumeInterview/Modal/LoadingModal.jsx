import React, { useEffect, useRef, useState } from 'react';
import { Modal, ModalBody, ModalHeader } from 'reactstrap';
import ButtonComponent from '../../../components/Button/Button';
import { Emoji, WAIT_Emoji } from '../../../assets';
import { useNavigate } from 'react-router';
import loadingData from "../../../assets/lotties/loading.json";
import Lottie from 'react-lottie';

const LoadingModal = ({ modal, text, setModal }) => {
    const navigate = useNavigate();
    const timer2 = useRef(null);
    const currentText = useRef(0);
    const width = useRef("100px");
    const [animText, setAnimText] = useState("In the works...");
    const defaultOptions = {
        loop: true,
        autoplay: true,
        animationData: loadingData,
        rendererSettings: {
            preserveAspectRatio: "xMidYMid slice",
        },
    };

    useEffect(() => {
        if (typeof text === "object") {
            if (modal === true) {
                refresh();
            } else {
                clearTimeout(timer2.current);
                timer2.current = null;
            }
        }
    }, [modal])


    function refresh() {
        setAnimText(text[currentText.current]);
        if (currentText.current === 0) {
            width.current = "100px";
            currentText.current = 1;
        } else if (currentText.current === 1) {
            width.current = "108px";
            currentText.current = 2;
        } else if (currentText.current === 2) {
            width.current = "160px";
            currentText.current = 0;
        }

        timer2.current = setTimeout(refresh, 2000);
    }

    return (
        <Modal
            isOpen={modal}
            backdrop={true}
            className="modal-dialog-centered modal-md thank-you-modal"
            style={{ maxWidth: "400px" }}
        >
            <div
                style={{ marginTop: "-73px" }}
                className="d-flex justify-content-center"
            >
                <img src={WAIT_Emoji} height={120} width={120} alt="" />
            </div>
            <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback" style={{ marginTop: "-25px" }}>
                <Lottie options={defaultOptions} height={140} width={350} />
                {/* <div className='d-flex justify-content-center'>
                    <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
                        Interview
                    </p>
                </div> */}
                <div className="text-center modal-description fw-bold">
                    {typeof text === "object" ? (
                        <div className='d-flex justify-content-center align-items-center' >
                            <div style={{ width: "180px" }}>
                                <div className='d-flex justify-content-center align-items-center'>
                                    <p className='loading-text' aria-live="polite">{animText}</p>
                                </div>
                            </div>
                        </div>
                    ) : <span>{text}</span>}
                </div>

            </ModalBody >
        </Modal >
    )
}

export default LoadingModal