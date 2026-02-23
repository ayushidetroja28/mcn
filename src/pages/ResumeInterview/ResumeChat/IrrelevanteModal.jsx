import React, { useState } from 'react';
import { Modal, ModalBody, ModalHeader } from 'reactstrap';
import ButtonComponent from '../../../components/Button/Button';
import { Emoji } from '../../../assets';
import { useNavigate } from 'react-router';

const IrrelevanteModal = ({ modal, setModal, submit }) => {
    const navigate = useNavigate();
    const [value, setValue] = useState("");
    return (
        <Modal
            isOpen={modal}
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
                        Irrelevante
                    </p>
                </div>
                <div className="text-start modal-description">
                    <span>{`Why this question is irrelevante?`}</span>
                    <div className='d-flex flex-column mt-2'>
                        <div>
                            <input type="radio" id="op1" name="fav_language" value="answer_captured_correctly" onChange={(e) => setValue(e.target.value)} />
                            <label for="op1" className='ms-1'>Prior answer is not captured correctly.</label>
                        </div>
                        <div>
                            <input type="radio" id="op2" name="fav_language" value="not_relevant" onChange={(e) => setValue(e.target.value)} />
                            <label for="op2" className='ms-1'>Not relevant question.</label>
                        </div>
                    </div>
                </div>

                <div className="mt-4 d-flex justify-content-end align-items-end">
                    <ButtonComponent
                        disabled={!value}
                        className="confirm-btn ms-2"
                        name="NEXT QUESTION!"
                        onClick={() => submit(value)}
                    />
                </div>

            </ModalBody >
        </Modal >
    )
}

export default IrrelevanteModal