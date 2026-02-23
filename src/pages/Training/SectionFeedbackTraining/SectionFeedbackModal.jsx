import React from 'react';
import { Modal, ModalBody } from 'reactstrap';
import ButtonComponent from '../../../components/Button/Button';
import { Emoji } from '../../../assets';


const SectionFeedbackModal = ({ modal, setModal }) => {

    const submit = () => {
        setModal(false);
        window.close();
    }
    return (
        <Modal
            isOpen={modal}
            toggle={() => {
                setModal(!modal);
            }}
            className="modal-dialog-centered modal-sm"
        >
            <ModalBody className="pb-3 px-sm-3 feedback-congo-modal">
                <div
                    className="d-flex justify-content-center emogi-m"
                >
                    <img src={Emoji} height={80} width={80} alt="" />
                </div>
                <div className="congo-text my-3 text-center">
                    Thank you
                </div>
                <div className="d-flex justify-content-center align-items-center">

                    <div className="text-center congo-description">
                        Your feedback has been sent successfully.
                    </div>
                </div>

                <div className="my-3 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        className="button-hurray"
                        name="HURRAY!"
                        onClick={() => submit()}
                    />
                </div>

            </ModalBody>
        </Modal>
    )
}

export default SectionFeedbackModal