import React, { useEffect, useState } from "react";
import { Button, Modal, Form } from "react-bootstrap";

const InterviewAcceptConfirm = (props) => {

  const { data,
    onHide,
    setSelectedTimeSlot,
    selectedTimeSlot,
    timeSlot,
    handleConfirmAccept } = props;

  const [time, setTime] = useState([]);

  useEffect(() => {
    if (timeSlot) {
      let a = [];
      Object.entries(timeSlot).forEach(([key, value]) => {
        a.push(value);
      })
      setTime(a);
    }
  }, [timeSlot])

  return (
    <Modal {...props} className="interview-modal" centered size="sm">
      <Modal.Header>
        <Modal.Title id="contained-modal-title-vcenter">
          {data?.accept_modal_title}
        </Modal.Title>
      </Modal.Header>

      <div>
        <span className="are-you">
          {data?.accept_modal_description}
        </span>
      </div>

      <div className="mt-2">
        <Form.Select aria-label="Default select example" onChange={(e) => setSelectedTimeSlot(e.target.value)}>
          <option>Choose Time Slot</option>
          {time.map((item, index) => <option key={index}>{item}</option>)}

          {/* <option>Not fit for interview.</option>
          <option>You've accepted another job offer.</option>
          <option>A family member is ill.</option> */}
        </Form.Select>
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
          disabled={!selectedTimeSlot}
          className="btn"
          variant="primary"
          onClick={handleConfirmAccept}
        >
          Yes
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default InterviewAcceptConfirm;
