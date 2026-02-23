import React from 'react';
import { Modal, ModalBody, ModalHeader } from 'reactstrap';
import ButtonComponent from '../../../components/Button/Button';
import { Emoji } from '../../../assets';
import { useNavigate } from 'react-router';

const ThankYouModalInterview = ({ modal, setModal, goPastInterview }) => {
    const navigate = useNavigate();
    return (
        <Modal
            isOpen={modal}
            backdrop={true}
            className="modal-dialog-centered modal-md thank-you-modal"
            style={{ maxWidth: "400px" }}
        >
            <div
                style={{ marginTop: "-55px" }}
                className="d-flex justify-content-center"
            >
                <img src={Emoji} height={80} width={80} alt="" />
            </div>
            {/* <ModalHeader>
            </ModalHeader> */}
            <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback">
                <div className='d-flex justify-content-center'>
                    <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
                        Interview
                    </p>
                </div>
                <div className="text-start modal-description">
                    <span>{`Thank you for attending interview and giving your valuable efforts, You can view the interview feedback under `}</span><span className='text-primary fw-bold cursor-pointer' onClick={() => goPastInterview()}>Past Interview</span>
                </div>

                <div className="mt-4 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        className="confirm-btn ms-2"
                        name="HURRAY!"
                        onClick={() => goPastInterview()}
                    />
                </div>

            </ModalBody >
        </Modal >
    )
}

export default ThankYouModalInterview