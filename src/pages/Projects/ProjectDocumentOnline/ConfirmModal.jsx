import React from "react";
import { Button, Modal } from "react-bootstrap";

const ConfirmModal = (props) => {
  return (
    <Modal {...props} className="interview-modal" centered size="md">
      <Modal.Header>
        <Modal.Title id="contained-modal-title-vcenter " className="text-success">
          Confirmation
        </Modal.Title>
      </Modal.Header>

      <div>
        <span className="are-you">

        </span>
        <strong>Are you sure you want to exit without save document?</strong>
      </div>
      <Modal.Footer>
        <Button
          className="btn"
          variant="outline-primary"
          onClick={props.onHide}
        >
          No
        </Button>
        <Button
          className="btn"
          variant="primary"
          onClick={props.onClickYes}
        >
          Yes
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ConfirmModal;
