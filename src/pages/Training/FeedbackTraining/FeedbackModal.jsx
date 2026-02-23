import React from 'react';
import { Modal, ModalBody } from 'reactstrap';
import ButtonComponent from '../../../components/Button/Button';


const FeedbackModal = ({modal, setModal}) => {

    const submit = () => {
        setModal(false);
    }
    return (
        <Modal
            isOpen={modal}
            backdrop={true}
            className="modal-dialog-centered modal-md thank-you-modal"
            style={{ maxWidth: "400px" }}
        >

            <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback">
                <div className='d-flex justify-content-center'>
                    <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
                        Give Feedback
                    </p>
                </div>
                <div className="text-start modal-description d-flex flex-column justify-content-start align-items-start">
                    <span className='text-start fw-bold'>{`Congratulation on completing Training course `}</span>
                    <span className='text-center'>{`We would love to hear from you.`}</span>

                </div>

                <div className="mt-4 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        className="confirm-btn ms-2"
                        name="GIVE FEEDBACK"
                        onClick={() => submit()}
                    />
                </div>

            </ModalBody >
        </Modal >
    )
}

export default FeedbackModal