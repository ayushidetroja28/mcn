import React, { useState } from "react";
import { Button, Modal, Form } from "react-bootstrap";
import "./Upcoming.styles.scss";
import { useDispatch } from "react-redux";
import { cancelInterviewByCandidateAPI, upcomingSessionAPI } from "../../../services/slices/sessionSlice";

const InterviewCancelReason = (props) => {

  const dispatch = useDispatch();
  const [other, setOther] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  // const clickOnYES = () => {
  //   props.cancelData.reason_for_cancel = rejectReason;
  //   dispatch(cancelInterviewByCandidateAPI({ path: props?.data?.api_main_route, data: props.cancelData })).then((res) => {
  //     if (res?.data?.statusCode === 200) {
  //       props.onHide();
  //       dispatch(upcomingSessionAPI({ path: `${props?.data?.api_main_route}?page=1&count=10` }))
  //     }
  //   });
  // }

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
          {props?.data?.cancel_modal_title}
        </Modal.Title>
      </Modal.Header>

      <div className="mt-2 other-feedback-textarea">
        <Form.Select aria-label="Default select example" onChange={(e) => {
          onChangeValue(e.target.value)
        }}>
          <option>Choose Reason</option>
          <option>You're sick.</option>
          <option>You've accepted another job offer.</option>
          <option>A family member is ill.</option>
          <option>Other</option>
        </Form.Select>
        {other && <textarea placeholder="Other Reason" key="random1" name="displayName" className="other-reason mt-2" onChange={(e) => setRejectReason(e.target.value)} />}
      </div>
      <Modal.Footer>
        <Button
          className="btn"
          variant="outline-primary"
          onClick={props.onHide}
        >
          No
        </Button>
        <Button disabled={!rejectReason} className="btn" variant="primary" onClick={() => props.clickOnYES(rejectReason)}>
          YES,CANCEL
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default InterviewCancelReason;
