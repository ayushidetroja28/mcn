import React from "react";
import { Button, Modal } from "react-bootstrap";

const ScheduleConfirmModal = (props) => {
  return (
    <Modal {...props} className="interview-modal" centered size="md">
      <Modal.Header>
        <Modal.Title id="contained-modal-title-vcenter">
          {props.title}
        </Modal.Title>
      </Modal.Header>

      <div>
        <strong>Are you sure you want to {props.description} request?</strong>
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

export default ScheduleConfirmModal;
