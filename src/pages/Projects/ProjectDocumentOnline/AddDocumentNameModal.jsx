import React from "react";
import { Button, Modal } from "react-bootstrap";

const AddDocumentNameModal = (props) => {
  return (
    <Modal {...props} className="interview-modal" centered size="md">
      <Modal.Header>
        <Modal.Title id="contained-modal-title-vcenter" className="text-success">
          Document name
        </Modal.Title>
      </Modal.Header>

      <div>
        <span className="are-you">

        </span>
        {/* <strong>Please add diagram name</strong> */}

        <div>
          <div className="email-label">Document name</div>
          <div className="email p-2">
            <input
              id='document_name'
              value={props.documentName}
              placeholder="Document name"
              type="text"
              className="ms-2 select-connection-email-invite-input"
              onChange={(e) => props.setDocumentName(e.target.value)}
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
          disabled={!props.documentName}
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

export default AddDocumentNameModal;
