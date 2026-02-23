import React from 'react';
import { Modal, ModalBody, ModalHeader } from 'reactstrap';
import ButtonComponent from '../../../components/Button/Button';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from "react-router-dom";
import { verifyEmailAPI } from '../../../services/slices/authSlice';
import { toast } from 'react-toastify';


const VerifyEmailModal = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const location = useLocation();
    const params = new URLSearchParams(location.search);

    // Get individual parameters
    const code = params.get('code');
    const username = params.get('username');
    const clientId = params.get('clientId');
    const submit = () => {
        const payload = {
            "username": username,
            "action": "confirm_sign_up",
            "confirmation_code": code,
            "clientId": clientId
        }
        dispatch(verifyEmailAPI(payload)).then((res) => {

            if (res?.data?.status === 200) {
                navigate("/");
            } else {
                toast.error(res?.message);
            }
        })
    }
    return (
        <Modal
            isOpen={true}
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
                        Verify your email address
                    </p>
                </div>
                <div className="text-start modal-description d-flex flex-column justify-content-center align-items-center">
                    <span className='text-center'>{`You've entered your email addres for your account. `}</span>
                    <span className='text-center'>{`Please verify your email address by clicking button below.`}</span>

                </div>

                <div className="mt-4 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        className="confirm-btn ms-2"
                        name="Verify your email"
                        onClick={() => submit()}
                    />
                </div>

            </ModalBody >
        </Modal >
    )
}

export default VerifyEmailModal