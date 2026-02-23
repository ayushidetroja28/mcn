import React from 'react';
import { Modal, ModalBody, ModalHeader } from 'reactstrap';
import ButtonComponent from '../../../components/Button/Button';
import { Emoji } from '../../../assets';
import { useNavigate } from 'react-router';
import { FaCheckCircle } from 'react-icons/fa';

const EnvSelectionModal = ({ modal, submit, setEnv, env, setModal }) => {
    const navigate = useNavigate();


    const rolesList = [
        {
            name: "Visual Studio Code",
            value: "vsCode",
        },
        {
            name: "Jupyter Notebook",
            value: "jupyterNotebook",
        },
    ];

    return (
        <Modal
            id='modal_header'
            isOpen={modal}
            backdrop={true}
            toggle={() => {
                setModal(!modal);
            }}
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
            <ModalBody id='modal_body' className="pb-3 px-sm-3 thank-you-modal give-feedback">
                <div className='d-flex justify-content-center'>
                    <p id='env_select' style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
                        Select Your Preferred Online Coding Environment
                    </p>
                </div>
                {/* <div className="text-start modal-description">
                    <span>{`Please choose your preferred option for online coding. Make your choice by clicking on the respective option below.`}</span>
                </div> */}
                <div className='d-flex mt-4 justify-content-center align-items-center'>
                    {rolesList.map((d, index) => {
                        return (
                            <div className="profile-text-icon mt-2" key={index}>
                                <label id={`label_${index}`} className={`px-5 ${d.value === env && "select-lebel"}}`}>
                                    <input id={`input_${index}`} type="radio" name="role" value={d.value} onChange={(e) => setEnv(e.target.value)} />
                                    {d.value === env && (
                                        <FaCheckCircle id={`check_${index}`} className="radio-check" />
                                    )}
                                    {d.name}
                                </label>
                            </div>
                        );
                    })}
                </div>


                <div className="mt-4 d-flex justify-content-center align-items-center">
                    {/* <ButtonComponent
                        className="confirm-btn ms-2 btn-secondary"
                        name="CANCEL"
                        onClick={() => setModal(false)}
                    /> */}
                    <ButtonComponent
                        id='btn_ok'
                        btnWidth={"83px"}
                        disabled={!env}
                        className="confirm-btn ms-2"
                        name="OK"
                        onClick={() => submit()}
                    />
                </div>

            </ModalBody >
        </Modal >
    )
}

export default EnvSelectionModal