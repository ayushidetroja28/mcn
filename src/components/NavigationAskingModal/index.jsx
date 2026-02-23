import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal, ModalBody } from 'reactstrap';
import { Dollar, Emoji } from '../../assets';
import ButtonComponent from '../Button';

const NavigationAskingModal = ({ modal, setModal }) => {

    const navigate = useNavigate();
    const [path, setPath] = useState('');
    return (
        <div><Modal
            isOpen={modal}
            toggle={() => {
                setModal(!modal);
            }}
            className="modal-dialog-centered modal-md"
        >
            <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback">
                <div className='d-flex justify-content-center'>
                    <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
                        Confirmation
                    </p>
                </div>
                <div className="text-start modal-description d-flex justify-content-center">
                    <span className='header-2'>{`What should be done next?`}</span>
                </div>

                <div className='my-3 d-flex justify-content-around'>
                    <label className={`px-5 ${path === 'yes' && "select-lebel"}}`}>
                        <input type="radio" name="path" value="yes" onChange={(e) => setPath('/explore/trainings')} />
                        Explore activities
                    </label>
                    <label className={`px-5 ${path === 'no' && "select-lebel"}}`}>
                        <input type="radio" name="path" value="no" onChange={(e) => setPath('/cep_career_goals')} />
                        Create CEP plan
                    </label>

                </div>

                <div className="my-3 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        id="token_credit_btn"
                        className="button-hurray"
                        name="SUBMIT"
                        onClick={() => { navigate(path) }}
                    />
                </div>

            </ModalBody>
        </Modal></div>
    )
}

export default NavigationAskingModal