import { Modal, ModalBody } from "reactstrap";
import parse from "html-react-parser";
import { useSelector } from "react-redux";
import { useState } from "react";
import closeIcon from "../../assets/images/survey/close@3x.png";
import { ModalHeader } from "react-bootstrap";

export default function ProjectInstructionsModal({
  modal,
  setModal,
  assignment,
}) {
  const { projectDetails, loading, viewProjectPointer } = useSelector(
    (state) => state.project
  );
  const { assignment_details, assignment_loading, assignment_duration } =
    useSelector((state) => state.assignment);
  const [data, setData] = useState(
    assignment ? assignment_details : projectDetails
  );

  return (
    <div className="test-instructions-container">
      <Modal
        id='modal_header'
        isOpen={modal}
        toggle={() => {
          setModal(!modal);
        }}
        className="modal-dialog-centered modal-md confirmation-modal"
        size="xl"
      >
        <ModalBody id='modal_body' className="pb-3 px-sm-3 feedback-congo-modal give-feedback">
          <div className="">
            <div className="">
              <img
                id='close_btn'
                src={closeIcon}
                alt="close icon"
                className="open-instructions-close-icon take-test-modal-close-icon-image"
                onClick={() => setModal(false)}
              />
              <div className="view-project-materials-wrapper-x">
                <ModalHeader>
                  <h1 id={`${'Instructions_header'}`} className="header-1 view-project-header-margin">
                    Instructions
                  </h1>
                </ModalHeader>
                <div id={`${parse(data?.instructions)}`} className="view-project-materails-list-container">
                  {parse(data?.instructions)}
                </div>
              </div>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
}
