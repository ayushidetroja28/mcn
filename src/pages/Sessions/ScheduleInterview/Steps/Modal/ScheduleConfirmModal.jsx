import React from "react";
import { Button, Modal } from "react-bootstrap";
import { Dollar } from "../../../../../assets";

const ScheduleConfirmModal = (props) => {
  return (
    <Modal {...props} className="interview-modal" centered size="md">
      <Modal.Header>
        <Modal.Title id="contained-modal-title-vcenter">
          {props?.data?.schedule_confirmation_modal_title}
        </Modal.Title>
      </Modal.Header>

      <div>
        <span className="are-you">
          <span
            style={{
              color: "#1f6bd9",
              fontWeight: 700,
            }}
          >
            <span
              style={{ fontSize: "18px", color: "#f4c92d", marginTop: "-3px" }}
            ><img src={Dollar} height={18} /></span>{" "}
            {props?.token || 0}
          </span>{" "}
          <span style={{
            color: "#666666",
            fontWeight: "normal",
          }}>
            will be deducted from your wallet after your Schedule this {props?.data?.session}.
          </span>
        </span>
        <br />
        <br />
        <strong>Are you sure you want to Schedule {props?.data?.session}?</strong>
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
