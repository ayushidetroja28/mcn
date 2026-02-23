import { Modal, ModalBody } from "reactstrap";
import ButtonComponent from "../Button/Button";
import { ButtonPrimary } from "../Buttons/Buttons";

export default function JobsConfirmationModal({ modal, setModal }) {
  return (
    <div className="jobs-confirmation-modal-container">
      <Modal
        isOpen={modal}
        className="modal-dialog-centered modal-md confirmation-modal"
      >
        <ModalBody className="pb-3 px-sm-3 feedback-congo-modal give-feedback">
          <div className=" header-3">Delete Confirmation</div>
          <div className="job-confirmation-inner-wrapper">
            <h1 className="header-5">
              You have Successfully applied for “UI/UX Designer”
            </h1>
            <h1 className="text-medium-normal job-confirmation-sub-text">
              Your Profile Match percentage for this job is low, we suggest
              taking one of the action
            </h1>
          </div>

          <div className="mt-4 d-flex justify-content-end align-items-end">
            <ButtonPrimary
              backgroundColor="blue-blue"
              title="done"
              onClick={() => setModal(false)}
            />
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
}
