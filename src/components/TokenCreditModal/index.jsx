import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal, ModalBody } from 'reactstrap';
import { Dollar, Emoji } from '../../assets';
import ButtonComponent from '../Button';

const TokenCreditModal = ({ modal, setModal, token, message, path, onClickSubmit }) => {

    const navigate = useNavigate();

    return (
        <div><Modal
            isOpen={modal}
            toggle={() => {
                setModal(!modal);
            }}
            className="modal-dialog-centered modal-sm"
        >
            <ModalBody className="pb-3 px-sm-3 rec-congo-modal">
                <div
                    className="d-flex justify-content-center emogi-m"
                >
                    <img src={Emoji} height={80} width={80} alt="" />
                </div>
                <div className="congo-text my-3 text-center" id="token_credit_title">
                    Congratulations
                </div>
                <div className="d-flex justify-content-center align-items-center">

                    <div className="text-center congo-description" id="token_credit_text">
                        You have earned <img className="my-auto" src={Dollar} height={15} alt="" /> <span className="coin-count" id="token_credit_count">{token}</span> {message}
                    </div>
                </div>

                <div className="my-3 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        id="token_credit_btn"
                        className="button-hurray"
                        name="HURRAY!"
                        onClick={() => { onClickSubmit ? onClickSubmit() : (path ? navigate(path) : setModal(false)) }}
                    />
                </div>

            </ModalBody>
        </Modal></div>
    )
}

export default TokenCreditModal