import React from 'react';
import { useNavigate } from 'react-router';
import { Modal, ModalBody } from 'reactstrap';
import ButtonComponent from '../../../components/Button/Button';
import { CERTIFICATE } from '../../../assets';
import CertificateEditor from '../CertificateEditor';

const CertificateModal = ({ modal, setModal, name, trainingName }) => {
    const navigate = useNavigate();
    return (
        <Modal
            isOpen={modal} toggle={() => setModal(false)}
            // backdrop={true}
            className="modal-dialog-centered modal-lg thank-you-modal"
        // style={{ maxWidth: "400px" }}
        >

            <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback">
                <div className='d-flex justify-content-center'>
                    <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
                        Certificate
                    </p>
                </div>
                <div className="text-start modal-description d-flex justify-content-center align-items-center">
                    <CertificateEditor setModal={setModal} name={name} trainingName={trainingName} />
                    {/* <img src={CERTIFICATE} height={500} /> */}
                    {/* <span>{`The camera is in use. Turn off the camera and then start the interview`}</span> */}
                </div>

                {/* <div className="mt-4 d-flex justify-content-end align-items-end">
                    <ButtonComponent
                        className="confirm-btn ms-2"
                        name="Close"
                        onClick={() => setModal(false)}
                    />
                </div> */}

            </ModalBody >
        </Modal >
    )
}

export default CertificateModal