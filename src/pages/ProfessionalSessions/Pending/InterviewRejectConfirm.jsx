import React, { useState } from "react";
import { Button, Modal, Form } from "react-bootstrap";

const InterviewRejectConfirm = (props) => {

  const { data,
    onHide,
    setRejectReason,
    rejectReason,
    handleConfirmReject } = props;

  const [other, setOther] = useState(false);

  const onChangeValue = (e) => {
    if (e === "Other") {
      setOther(true); setRejectReason("");
    } else if (e === "Choose Reason") {
      setOther(false); setRejectReason("")
    } else {
      setOther(false); setRejectReason(e)
    }
  }

  return (
    <Modal {...props} className="interview-modal" centered size="sm">
      <Modal.Header>
        <Modal.Title id="contained-modal-title-vcenter">
          {data?.reject_modal_title}
        </Modal.Title>
      </Modal.Header>

      <div>
        <span className="are-you">
          {data?.reject_modal_description}
        </span>
      </div>

      <div className="mt-2 other-feedback-textarea">
        <Form.Select aria-label="Default select example" onChange={(e) => {
          onChangeValue(e.target.value)
        }}>
          <option>Choose Reason</option>
          <option>Personal emergency</option>
          <option>Scheduling conflict</option>
          <option>Other</option>
        </Form.Select>
        {other && <textarea placeholder="Other Reason" key="random1" name="displayName" className="other-reason mt-2" onChange={(e) => setRejectReason(e.target.value)} />}
      </div>

      <Modal.Footer>
        <Button
          className="btn"
          variant="outline-primary"
          onClick={onHide}
        >
          No
        </Button>
        <Button
          disabled={!rejectReason}
          className="btn"
          variant="primary"
          onClick={handleConfirmReject}
        >
          Yes
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default InterviewRejectConfirm;
