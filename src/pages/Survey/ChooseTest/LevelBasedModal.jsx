import React, { useState } from 'react';
import { Modal, ModalBody } from 'reactstrap';
import ButtonComponent from '../../../components/Button/Button';

const LevelBasedModal = ({ modal, submitJOB }) => {
    const [value, setValue] = useState('');
    const clickOnSubmit = () => {
        submitJOB(value);
    }

    return (
        <Modal
            isOpen={modal}
            backdrop={true}
            className="modal-dialog-centered modal-md thank-you-modal"
            style={{ maxWidth: "500px" }}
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
                        Confirmation
                    </p>
                </div>
                <div className="text-start modal-description">
                    <span className='header-2'>{`Are you targeting a level based test?`}</span>
                </div>

                <div className='my-3 d-flex justify-content-around'>
                    <label className={`px-5 ${value === 'yes' && "select-lebel"}}`}>
                        <input type="radio" name="value" value="yes" onChange={(e) => setValue(e.target.value)} />

                        YES
                    </label>
                    <label className={`px-5 ${value === 'no' && "select-lebel"}}`}>
                        <input type="radio" name="value" value="no" onChange={(e) => setValue(e.target.value)} />

                        NO
                    </label>

                </div>


                <div className='d-flex justify-content-center align-items-center mt-3'>
                    <ButtonComponent
                        disabled={!value}
                        className="auth-submit-btn"
                        name="Submit"
                        size="lg"
                        onClick={() => clickOnSubmit()}
                    />
                </div>



                {/* <div style={{ marginTop: "10px" }} className="other-input">
                    <input type='job_description' placeholder="Email" key="random1" name="displayName" className="other-resume-input  mt-2" defaultValue={data?.job_description || ""} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div style={{ marginTop: "10px" }} className="other-input">
                    <input type='number' placeholder="Phone number" key="random1" name="displayName" className="other-resume-input  mt-2" defaultValue={data?.phone_number || ""} onChange={(e) => setPhone(e.target.value)} />
                </div>

                <div className="mt-4 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        disabled={!job_description && !phone}
                        className="confirm-btn ms-2"
                        name={"Submit"}
                        onClick={() => clickOnSubmit()}
                    />
                </div> */}

            </ModalBody >
        </Modal >
    )
}

export default LevelBasedModal