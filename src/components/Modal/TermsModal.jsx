import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Modal, ModalBody } from 'reactstrap';
import { addTermsConditionAPI, getTermsConditionAPI } from '../../services/slices/authSlice';
import ButtonComponent from '../Button/Button';
import Loader from '../Loader';

const TermsModal = ({ modal, setModal, termData, clickONAccept }) => {
    const dispatch = useDispatch();
    const { loading } = useSelector((state) => state.auth)

    const apiCall = () => {
        if (termData.type === 'signup') {
            clickONAccept();
        } else {
            dispatch(addTermsConditionAPI({
                "tc_version": termData?.version || '',
                "ip_address": termData?.ipAddress,
                "username": termData?.user_name,
                "user_type": localStorage.getItem('user_type')
            })).then((res) => {
                if (res?.data?.status === 200) {
                    if (termData.type === 'signup') {
                        clickONAccept();
                    } else {
                        clickONAccept();
                    }
                }
            })

        }
    }
    return (
        <Modal
            isOpen={modal}
            toggle={() => {
                setModal(!modal);
            }}
            className="modal-dialog-centered modal-lg terms-modal"
        >
            <ModalBody className="pb-3 px-sm-3 feedback-congo-modal give-feedback">

                <div className=''>
                    {loading && <Loader />}
                    <div className="modal-name my-3 text-start fw-bold" id='profile_delete_modal_header'>
                        Terms of Service&nbsp;<span>and</span>&nbsp; privacy policy
                    </div>
                    <div className="text-start modal-description" id='profile_delete_modal_data' style={{ maxHeight: `${window.innerHeight - 250}px`, overflowY: "scroll" }}>
                        {termData?.terms?.map((item) => (
                            <>
                                <b>{item?.name || ""}</b><br />
                                {item?.value?.map((listItem) => (
                                    <>
                                        {listItem || ''}
                                        <br />
                                    </>
                                ))}
                                <br />
                            </>
                        ))}

                    </div>

                    {/* <input type="checkbox" id="vehicle1" name="vehicle1" value="Bike" onChange={() => setModal(false)} />
                <label for="vehicle1"> Please click here!</label> */}
                    <div className="my-4 d-flex justify-content-end align-items-end">
                        <ButtonComponent
                            id='profile_delete_modal_cancel_btn'
                            className="cancel-btn"
                            name="ACCEPT"
                            color="white"
                            variant="outline-primary"
                            onClick={() => apiCall()}
                        />

                    </div>
                </div>
            </ModalBody>
        </Modal>

    )
}

export default TermsModal