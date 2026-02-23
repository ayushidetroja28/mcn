import React from "react";
import { Button, Modal } from "react-bootstrap";
import { Dollar } from "../../../../../assets";

const ScheduleConfirmModal = (props) => {
  return (
    <Modal {...props} className="interview-modal" centered size="md">
      <Modal.Header>
        <Modal.Title id="contained-modal-title-vcenter">
          Interview Schedule Confirmation
        </Modal.Title>
      </Modal.Header>

      <div>

        <br />
        <br />
        <strong>Are you sure you want to Schedule this Interview?</strong>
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
