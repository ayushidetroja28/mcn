import React, { useEffect, useState } from 'react';
import { Modal, ModalBody, ModalHeader } from 'reactstrap';
import ButtonComponent from '../../../components/Button/Button';
import { Emoji } from '../../../assets';
import { useNavigate } from 'react-router';

const GroqResponseModal = ({ modal, isLastStep, submit, response }) => {
    const navigate = useNavigate();
    const [disable, setDisable] = useState(true);

    useEffect(() => {
        handleSpeak(response);
    }, [])

    const handleSpeak = (text) => {
        console.log("-------text---", text);
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onend = () => {
            console.log('Speech has ended');
            setDisable(false);
            // You can perform additional actions here when the speech ends
        };
        speechSynthesis.speak(utterance);
    };

    return (
        <Modal
            isOpen={modal}
            backdrop={true}
            className="modal-dialog-centered modal-md thank-you-modal"
            style={{ maxWidth: "500px" }}
        >
            {/* <div
                style={{ marginTop: "-55px" }}
                className="d-flex justify-content-center"
            >
                <img src={Emoji} height={80} width={80} alt="" />
            </div> */}
            {/* <ModalHeader>
            </ModalHeader> */}
            <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback">
                <div className='d-flex justify-content-center'>
                    <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
                        Result
                    </p>
                </div>
                <div className="text-start modal-description">
                    <span>{response}</span>
                </div>

                <div className="mt-4 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        disabled={disable}
                        className="confirm-btn ms-2"
                        name={isLastStep ? "Submit" : "Next Question!"}
                        onClick={() => submit()}
                    />
                </div>

            </ModalBody >
        </Modal >
    )
}

export default GroqResponseModal