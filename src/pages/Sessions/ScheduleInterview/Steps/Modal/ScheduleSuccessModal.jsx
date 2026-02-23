import React from "react";
import { Button, Modal } from "react-bootstrap";
import { Dollar, Emoji } from "../../../../../assets";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearInterviewByIDData } from "../../../../../services/slices/sessionSlice";

const ScheduleSuccessModal = (props) => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  console.log("---props------", props);

  const clickNext = () => {
    dispatch(clearInterviewByIDData());
    if (props.data.type === "interview") {
      navigate("/interview/overview");
    } else if (props.data.type === "mentor") {
      navigate("/mentor/overview");
    } else if (props.data.type === "coach") {
      navigate("/coach/overview");
    }
  }

  return (
    <Modal {...props} className="interview-modal" centered size="md">
      <Modal.Header>
        <div
          style={{ marginTop: "-70px" }}
          className="d-flex justify-content-center"
        >
          <img src={Emoji} height={80} width={80} alt="" />
        </div>
        <Modal.Title id="contained-modal-title-vcenter">
          {" "}
          <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
            {props?.data?.session_name} Schedule Successfully
          </p>
        </Modal.Title>
      </Modal.Header>

      <div>
        <p>
          Your {props?.data?.session_name} Schedule successfully with {props?.designation} on {props?.date}. you have paid{" "}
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
          Tokens for this Session
        </p>
      </div>
      <Modal.Footer>
        <Button className="btn" variant="primary" onClick={() => clickNext()}>
          HURRAY!
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ScheduleSuccessModal;
