import React from "react";
import { Button, Modal } from "react-bootstrap";


const Notes = (props) => {
  return (
    <>
      <Modal {...props} className="notes-modal" centered size="lg">
        <Modal.Header>
          <div className="d-flex justify-content-between">

            <Modal.Title id="contained-modal-title-vcenter">
              Notes
            </Modal.Title>
            <div className="mt-auto">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={props.onHide}
              ></button>
            </div>
          </div>
        </Modal.Header>

        <div>
          <p className="text-start mx-2">
            {props?.dataContent}
          </p>
        </div>

      </Modal>
    </>
  );
};

export default Notes;
