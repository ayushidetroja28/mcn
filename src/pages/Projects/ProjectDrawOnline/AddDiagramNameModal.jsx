import React from "react";
import { Button, Modal } from "react-bootstrap";

const AddDiagramNameModal = (props) => {
  return (
    <Modal {...props} className="interview-modal" centered size="md">
      <Modal.Header>
        <Modal.Title id="contained-modal-title-vcenter" className="text-success">
          Diagram name
        </Modal.Title>
      </Modal.Header>

      <div>
        <span className="are-you">

        </span>
        {/* <strong>Please add diagram name</strong> */}

        <div>
          <div className="email-label">Diagram name</div>
          <div className="email p-2">
            <input
              id='diagram_name'
              value={props.diagramName}
              placeholder="Diagram name"
              type="text"
              className="ms-2 select-connection-email-invite-input"
              onChange={(e) => props.setDiagramName(e.target.value)}
            />
          </div>
        </div>
      </div>
      <Modal.Footer>
        <Button
          className="btn"
          variant="outline-primary"
          onClick={props.onHide}
        >
          Cancel
        </Button>
        <Button
          disabled={!props.diagramName}
          className="btn"
          variant="primary"
          onClick={props.onClickYes}
        >
          Submit
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AddDiagramNameModal;
