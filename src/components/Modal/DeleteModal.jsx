import React from 'react'
import { Modal, ModalBody } from 'reactstrap';
import ButtonComponent from '../Button/Button';

const DeleteModal = ({ modal, setModal, type, data, onClickDelete }) => {
    return (
        <Modal
            isOpen={modal}
            toggle={() => {
                setModal(!modal);
            }}
            className="modal-dialog-centered modal-md confirmation-modal"
        >
            <ModalBody className="pb-3 px-sm-3 feedback-congo-modal give-feedback">

                <div className="modal-name my-3 text-start" id='profile_delete_modal_header'>
                    Delete Confirmation
                </div>
                <div className="text-start modal-description" id='profile_delete_modal_data'>
                    Are you sure you want to delete <span className='sub-text'>{data}</span> {type}?
                </div>

                <div className="mt-4 d-flex justify-content-end align-items-end">
                    <ButtonComponent
                        id='profile_delete_modal_cancel_btn'
                        className="cancel-btn"
                        name="CANCEL"
                        color="white"
                        variant="outline-primary"
                        onClick={() => setModal(false)}
                    />
                    <ButtonComponent
                        id='profile_delete_modal_delete_btn'
                        className="confirm-btn ms-2"
                        name="YES, DELETE"
                        onClick={() => onClickDelete()}
                    />
                </div>

            </ModalBody>
        </Modal>
    )
}

export default DeleteModal