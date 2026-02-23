import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Modal, ModalBody, Nav, NavItem, NavLink, Row } from "reactstrap";
import { Dollar, Emoji } from "../../../assets";
import ButtonComponent from "../../../components/Button/Button";
import FeedbackGiven from "./FeedbackGiven";
import FeedbackRequest from "./FeedbackRequest";
import { getAllFeedsGivenByCandidateApi } from "../../../services/slices/feedbackSlice";
import leftArrow from "../../../assets/images/survey/previous-arrow.png";
import rightArrow from "../../../assets/images/survey/next-arrow.png";
import { ButtonPrimary } from "../../../components/Buttons/Buttons";

const FeedbackGive = () => {
  const [active, setActive] = useState("1");
  const [modal, setModal] = useState(false);
  const dispatch = useDispatch();

  const toggle = (tab) => {
    if (active !== tab) {
      setActive(tab);
    }
  };

  useEffect(() => {
    dispatch(getAllFeedsGivenByCandidateApi());
  }, []);

  const { getAllFeedsGivenByCandidateData, giveFeedbackData } = useSelector(
    (state) => state?.feedback
  );

  const congo = (
    <Modal
      isOpen={modal}
      toggle={() => {
        setModal(!modal);
      }}
      className="modal-dialog-centered modal-sm"
    >
      <ModalBody className="pb-3 px-sm-3 feedback-congo-modal">
        <div className="d-flex justify-content-center emogi-m">
          <img src={Emoji} height={80} width={80} alt="" />
        </div>
        <div className="congo-text my-3 text-center">Congratulations</div>
        <div className="d-flex justify-content-center align-items-center">
          <div className="text-center congo-description">
            You have earned{" "}
            <img className="my-auto" src={Dollar} height={15} alt="" />{" "}
            <span className="coin-count">200</span> by giving 10 Feedback
          </div>
        </div>

        <div className="my-3 d-flex justify-content-center align-items-center">
          <ButtonComponent
            className="button-hurray"
            name="HURRAY!"
            onClick={() => setModal(false)}
          />
        </div>
      </ModalBody>
    </Modal>
  );

  return (
    <div>
      {modal && congo}
      <Row className="justify-content-between align-items-center pt-5 pb-3 px-3">
        <h4 className="fw-bold">Feedback Requested by your Connections</h4>
      </Row>

      <div className="mx-3">
        <Nav className="mb-0 cursor-pointer feedback-nav">
          <NavItem>
            <NavLink
              active={active === "1"}
              onClick={() => {
                toggle("1");
              }}
              className={`py-3 ${active === "1"
                  ? "text-primary feedback-nav-active"
                  : "text-secondary"
                }`}
            >
              <span className="ms-2">Feedback Request</span>
              <span className="bg-primary bg-opacity-10 rounded-5 px-2 py-1 fs-12 ms-1">
                {giveFeedbackData?.length || 0}
              </span>
            </NavLink>
          </NavItem>

          <NavItem className="ms-3">
            <NavLink
              active={active === "2"}
              onClick={() => {
                toggle("2");
              }}
              className={`py-3 ${active === "2"
                  ? "text-primary feedback-nav-active"
                  : "text-secondary"
                }`}
            >
              <span className="ms-2">Feedback Given</span>
              <span className="bg-primary bg-opacity-10 rounded-5 px-2 py-1 fs-12 ms-1">
                {getAllFeedsGivenByCandidateData?.length || 0}
              </span>
            </NavLink>
          </NavItem>
        </Nav>
        <div className="low-hr" />
        <div className="requested-surveys-navigate-container past-projects-navigate-container">
          <img
            src={leftArrow}
            alt="arrow"
            className="rquested-survey-left-arrow requested-survey-arrow"
            onClick={() => {
              toggle("1");
            }}
          />
          {active === "1" ? (
            <ButtonPrimary
              rounded
              backgroundColor="blue-blue"
              title={`Feedback Request (${giveFeedbackData?.length || 0})`}
            />
          ) : (
            <ButtonPrimary
              rounded
              backgroundColor="blue-blue"
              title={`Feedback Given (${getAllFeedsGivenByCandidateData?.length || 0})`}
            />
          )}
          <img
            src={rightArrow}
            alt="arrow"
            className="rquested-survey-right-arrow requested-survey-arrow"
            onClick={() => {
              toggle("2");
            }}
          />
        </div>
        {active === "1" ? <FeedbackRequest /> : <FeedbackGiven />}
      </div>
    </div>
  );
};

export default FeedbackGive;
