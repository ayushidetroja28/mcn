import { Modal, ModalBody } from "reactstrap";
import closeIcon from "../../assets/images/survey/close@3x.png";
import TestCommon from "../TestCommon/TestCommon";

export default function TestInstructions({ modal, setModal }) {

  const { candidateProfileData } = useSelector((state) => state.auth);

  return (
    <div className="test-instructions-container">
      <Modal
        isOpen={modal}
        toggle={() => {
          setModal(!modal);
        }}
        className="modal-dialog-centered modal-md confirmation-modal"
      >
        <ModalBody className="pb-3 px-sm-3 feedback-congo-modal give-feedback">
          <div className="">
            <div className="">
              <img
                src={closeIcon}
                alt="close icon"
                className="open-instructions-close-icon take-test-modal-close-icon-image"
                onClick={() => setModal(false)}
              />
              <TestCommon
                test
                header={`Hey ${candidateProfileData?.first_name ? candidateProfileData?.first_name : localStorage.getItem("user_name")}, please read the instructions carefully and begin the test`}
                list={[
                  "Try to answer all the questions to get a good rank on score board.",
                  "Candidates need a score of 85% or higher to receive a Certificate of Excellence.",
                  "Utilize the 'Mark for Review' option during the exam to flag questions you'd like to revisit before final submission.",
                  "Remember to manage your time effectively, as the clock will be ticking for each specific question, and make sure to submit your response before the allocated time runs out.",
                  "After you have attempted all the questions, click the 'Submit Test' button on review page to submit your answers..",
                  "If you exit full screen or change tabs, your test will be automatically submitted.",
                ]}
                buttonText="close"
                onClick={() => setModal(false)}
              />
            </div>
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
}
