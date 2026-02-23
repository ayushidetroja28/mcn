import React from 'react'
import { Modal, ModalBody } from 'reactstrap'
import { CloseIcon } from '../../../assets'

const EKSNotRunnigModal = ({ modal, onClickCloseEKSModal }) => {
    return (
        <Modal
            isOpen={modal}
            backdrop={true}
            className="modal-dialog-centered modal-md thank-you-modal"
            style={{ maxWidth: "500px" }}
        >
            <div className="d-flex justify-content-end">
                <img
                    className="cursor-pointer"
                    src={CloseIcon}
                    height={24}
                    width={24}
                    alt=""
                    onClick={() => onClickCloseEKSModal()}
                />
            </div>
            {/* <ModalHeader>
                        </ModalHeader> */}
            <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback">
                <div className='d-flex justify-content-center'>
                    <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
                        Just a quick heads-up
                    </p>
                </div>
                <div className="text-center modal-description mb-2">
                    <span>{`Our development servers are up and running daily between `}<strong>9:00 AM and 6:00 PM.</strong>{` We'd love to have you back in during that time to continue your practice!`}</span>
                </div>
                <div style={{ backgroundColor: "#e3f2fd", border: "1px solid #0867ec", borderRadius: "4px", padding: "16px", fontSize: "12px" }}>
                    <span style={{ color: "#666666" }}>{`If you ever need access outside these hours or have something special in mind, don’t worry — just send us a message at`} <div className='text-primary'>mcn-support@techknowledge.io.</div> {`We’re here to help and happy to work something out with you.`}</span>
                </div>
                <div className='mt-3' style={{ color: "#9e812d", borderRadius: "4px", padding: "8px", fontSize: "12px" }}>
                    <span>{`Thanks a ton for being part of this journey with us. Keep learning, keep building — we’re cheering for you!`}</span>
                </div>

            </ModalBody >
        </Modal>
    )
}

export default EKSNotRunnigModal