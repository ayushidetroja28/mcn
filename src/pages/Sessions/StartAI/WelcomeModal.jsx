import React from 'react';
import { useNavigate } from 'react-router';
import { Modal, ModalBody } from 'reactstrap';
import ButtonComponent from '../../../components/Button/Button';

const WelcomeModal = ({ modal, setModal }) => {
    const navigate = useNavigate();
    return (
        <Modal
            isOpen={modal}
            backdrop={true}
            className="modal-dialog-centered modal-md thank-you-modal"
            style={{ maxWidth: "400px" }}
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
                        Instructions for the interview
                    </p>
                </div>
                <div className="text-start modal-description">
                    <span>{`Click on Start and play your first question. `}</span>
                </div>

                <div className="mt-4 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        className="confirm-btn ms-2"
                        name="OK"
                        onClick={() => setModal(false)}
                    />
                </div>

            </ModalBody >
        </Modal >
    )
}

export default WelcomeModal