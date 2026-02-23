import "./LoaderModal.scss";
import { Modal, ModalBody } from "reactstrap";
import loaderModalImage from "../../assets/images/survey/loader-image.png";

export default function LoaderModal({ modal, text }) {
  return (
    <div className="loader-modal-container">
      <Modal
        isOpen={modal}
        className="modal-dialog-centered modal-90w confirmation-modal loader-modal-wrapper"
        dialogClassName="modal-90w"
      >
        <ModalBody className="">
          <div className="loader-modal-wrapper">
            <h1 className="loader-modal-text header-3">{text}</h1>
            <img
              className="loader-modal-image"
              src={loaderModalImage}
              alt="loader"
            />
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
}
