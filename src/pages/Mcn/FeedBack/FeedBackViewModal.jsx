import React from "react";
import { Button, Container, ModalTitle } from "react-bootstrap";
import { Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap";
import { Avatar, Level } from "../../../assets";
import FeedbackCircleProgress from "../../../components/FeedbackCircleProgress";
import FeedbackLineProgress from "../../../components/FeedbackLineProgress";

const FeedBackViewModal = (props) => {
  return (
    <Modal {...props}
      isOpen={props.show}
      className="modal-dialog-centered modal-md feedback-info-modal">
      <ModalHeader closeButton>
        <ModalTitle className="modal-title" id="contained-modal-title-vcenter">
          Feedback on Low Fidelity
        </ModalTitle>
      </ModalHeader>
      <ModalBody>
        <Container className="mt-1">
          <div className="feedback-request-div">
            <div className='pb-4'>
              <div className="d-flex justify-content-between">
                <div className="d-flex">
                  <div>
                    <img
                      alt=""
                      className="rounded-5 border border-1 border-white"
                      src={Avatar}
                      height="30"
                      width="30"
                    />
                    <div className="d-flex justify-content-center align-items-center">
                      <div className="Rectangle-Copy d-flex">
                        <img
                          alt=""
                          src={Level}
                          height="5"
                          width="7"
                        /><div className="text">
                          5
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex flex-column mx-3">
                    <span className="fs-12">{"Mandar Sawant"}</span>
                    <span className="designation">UI Designer at Procreator Pvt Ltd</span>
                  </div>
                </div>
                <div className='mb-auto me-3'>
                  <div className="feedback-request-date">Feedback requested on</div>
                  <div className="feedback-date">{"02 Mar 2023"}</div>
                </div>
                <div className='mb-auto'>
                  <div className='feedback-worked'>{"Worked on same project"}</div>
                </div>
              </div>

              <hr className='my-4' />

              <div className="feedback">
                <div className="d-flex justify-content-between my-2">
                  <div className="my-auto ">
                    <FeedbackCircleProgress rating={3.5 || 0} />
                  </div>
                  <div>
                    <div className="mt-2">
                      <FeedbackLineProgress rating={2.5 || 0} name="Technically" />
                    </div>
                    <div className="mt-2">
                      <FeedbackLineProgress rating={4 || 0} name="Conceptually" />
                    </div>
                    <div className="mt-2">
                      <FeedbackLineProgress rating={5 || 0} name="Graphically" />
                    </div>
                  </div>
                  <div>
                    <div className="mt-2">
                      <FeedbackLineProgress rating={2 || 0} name="Practically" />
                    </div>
                    <div className="mt-2">
                      <FeedbackLineProgress rating={3 || 0} name="Theoretically" />
                    </div>
                  </div>
                </div>

                {/* <div className="connection-name mt-3">
                            Annie Gerow and 2 connections <span className="sub-text">have given you feedback</span>
                        </div> */}
              </div>
            </div>
          </div>


        </Container>
      </ModalBody>
      <ModalFooter>
        <Button onClick={props.onHide}>CLOSE</Button>
      </ModalFooter>
    </Modal>
  );
};

export default FeedBackViewModal;
