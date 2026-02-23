import React from 'react';
import { Modal, ModalBody, ModalHeader } from 'reactstrap';
import ButtonComponent from '../../../components/Button/Button';
import { Emoji } from '../../../assets';
import { useNavigate } from 'react-router';

const ExternalCandidateModal = ({ modal, setModal }) => {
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
                        Hang Tight – We're Matching the Best Talent for You

                    </p>
                </div>
                <div className="text-start modal-description">
                    <span>{`Our intelligent system is reviewing the submitted profiles to find the top candidates for your role. This might take a few seconds to a minute. Feel free to return shortly or click the refresh icon to manually check for matches.`}</span>
                </div>

                <div className="mt-4 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        className="confirm-btn ms-2"
                        name="OKAY!"
                        onClick={() => setModal(false)}
                    />
                </div>

            </ModalBody >
        </Modal >
    )
}

export default ExternalCandidateModal