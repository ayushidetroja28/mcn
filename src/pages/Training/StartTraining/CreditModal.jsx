import React from 'react';
import { Modal, ModalBody, ModalHeader } from 'reactstrap';
import ButtonComponent from '../../../components/Button/Button';
import { Emoji } from '../../../assets';
import { useNavigate } from 'react-router';

const CreditModal = ({ modal, setModal, name, list, closeModal }) => {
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
                        Training
                    </p>
                </div>
                <div className="text-start modal-description">
                    <span>{`The videos in this training are from various YouTube channels listed below and are credited for the content.`}</span>
                    <br />
                    <span>{`The tokens charged are for the infrastructure and myCareerNext training videos. There is no charge for YouTube content.`}</span>
                    <hr />
                    <ul>
                        {list?.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>

                <div className="mt-4 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        className="confirm-btn ms-2"
                        name="START TRAINING!"
                        onClick={() => { setModal(false); closeModal() }}
                    />
                </div>

            </ModalBody >
        </Modal >
    )
}

export default CreditModal