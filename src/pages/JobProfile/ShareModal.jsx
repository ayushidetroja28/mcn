import React from "react";
import { Button, Container, ModalTitle } from "react-bootstrap";
import { Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap";
import facebookURL from "../../assets/images/icons/facebook.png";
import linkedinURL from "../../assets/images/icons/linkedin.png";
import instagramURL from "../../assets/images/icons/instagram.png";

const ShareModal = (props) => {
  return (
    <Modal {...props}
      isOpen={props.show}
      className="modal-dialog-centered modal-md share-modal">
      <ModalHeader closeButton>
        <ModalTitle className="modal-title" id="contained-modal-title-vcenter">
          Share your profile
        </ModalTitle>
      </ModalHeader>
      <ModalBody>
        <div className="mt-1">
          <div className='pb-1'>
            <div className="text">
              Share your profile with your friends and earn extra coins with a bonus of 100 points in profile score.
            </div>

            <div className="d-flex justify-content-between mt-4">
              <div className="social-links-div d-flex" >
                <img src={facebookURL} style={{ marginTop: "2px" }} />
                <div>
                  Facebook
                </div>
              </div>
              <div className="social-links-div d-flex" >
                <img src={linkedinURL} style={{ marginTop: "2px" }} />
                <div>
                  Linkedin
                </div>
              </div>
              <div className="social-links-div d-flex" >
                <img src={instagramURL} style={{ marginTop: "2px" }} />
                <div>
                  Instagram
                </div>
              </div>
            </div>

          </div>


        </div>
      </ModalBody>
      <ModalFooter>
        <Button onClick={props.onHide}>SHARE</Button>
      </ModalFooter>
    </Modal>
  );
};

export default ShareModal;
