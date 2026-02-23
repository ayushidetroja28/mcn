import { Modal } from "react-bootstrap";
import { useSelector } from "react-redux";
import "./TestResultsModal.css"

export default function TestResultsModal({ show, handleClose }) {
  const { testResult } = useSelector((state) => state.test);
  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      style={{ padding: "50px" }}
      id='modal'
    >
      <div className="test-results-modal-container">
        <div className="test-results-modal-wrapper">
          <h1 id='test_result' className="header-1">Test Result: {testResult}</h1>
        </div>
      </div>
    </Modal>
  );
}
