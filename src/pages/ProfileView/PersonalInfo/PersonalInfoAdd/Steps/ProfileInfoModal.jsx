import React from 'react';
import { useNavigate } from 'react-router';
import { Modal, ModalBody } from 'reactstrap';
import { CHECK_MARK, DELETE_MARK, Emoji } from '../../../../../assets';
import { ButtonComponent } from '../../../../../components';

const ProfileInfoModal = ({ modal, text, setModal }) => {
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
            <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback">
                <div className='d-flex justify-content-center'>
                    <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
                        Profile Information
                    </p>
                </div>
                <div className="text-center modal-description">
                    <span>Based on your resume, we have updated your profile. Please update the remaining details to achieve 100% profile completion.</span>
                </div>
                <div className='text-start mt-3'>
                    <ul>
                        {(text || [])?.map((item) => <div className='d-flex'><img className='my-auto me-1' height={16} src={item?.value === true ? CHECK_MARK : DELETE_MARK} />{item?.key}</div>)}
                    </ul>
                </div>
                {/* <div className='mt-2 text-danger fw-bold'>
                    Please update the remaining details to achieve 100% profile completion.
                </div> */}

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

export default ProfileInfoModal