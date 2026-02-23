import React from "react";
import { Button, Modal } from "react-bootstrap";
import "./Upcoming.styles.scss";

const InterviewCancelConfirm = (props) => {
  return (
    <Modal {...props} className="interview-modal" centered size="sm">
      <Modal.Header>
        <Modal.Title id="contained-modal-title-vcenter">
          {props?.data?.cancel_modal_title}
        </Modal.Title>
      </Modal.Header>

      <div>
        <span className="are-you">
          {props?.data?.cancel_modal_description}
        </span>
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
          onClick={props.handleOpenCanselReason}
        >
          Yes
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default InterviewCancelConfirm;
