import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Col, Modal, ModalBody, Row } from "reactstrap";
import { Avatar, CloseIcon, Level, NoFeedback } from "../../../assets";
import ButtonComponent from "../../../components/Button/Button";
import FeedbackCircleProgress from "../../../components/FeedbackCircleProgress";
import FeedbackLineProgress from "../../../components/FeedbackLineProgress";
import Loader from "../../../components/Loader/Loader";
import { dummyImage, firstCap } from "../../../utils/utils";
import moment from "moment";
import { getAllFeedsGivenByCandidateApi } from "../../../services/slices/feedbackSlice";

const FeedbackGiven = () => {
  const [displaySModal, setDisplaySModal] = useState(false);
  const [data, setData] = useState();
  const [jsonData, setJSONData] = useState();
  const dispatch = useDispatch();

  const { getAllFeedsGivenByCandidateData, loading } = useSelector(
    (state) => state?.feedback
  );

  useEffect(() => {
    data && setJSONData(JSON.parse(data?.feedback));
  }, [data]);

  useEffect(() => {
    dispatch(getAllFeedsGivenByCandidateApi());
  }, []);

  const feedback = (
    <Modal
      isOpen={displaySModal}
      toggle={() => {
        setDisplaySModal(!displaySModal);
      }}
      className="modal-dialog-centered modal-md feedback-info-modal"
    >
      <ModalBody className="p-0">
        <div className="d-flex justify-content-between px-3 pt-4">
          <div className="modal-name">Feedback</div>
          <img
            className="cursor-pointer"
            src={CloseIcon}
            height={24}
            width={24}
            alt=""
            onClick={() => setDisplaySModal(false)}
          />
        </div>
        <hr className="my-3" />
        <div className="px-3 pb-4">
          <div className="feedback-to my-3">
            Your Feedback to {firstCap(data?.candidate_name)} on{" "}
            {firstCap(data?.candidate_requested_skill)}
          </div>

          <div className="feedback">
            <div className="d-flex justify-content-between my-2 flex-wrap">
              <div className="my-auto ">
                <FeedbackCircleProgress rating={data?.feedback_average || 0} />
              </div>
              <div>
                <div className="mt-2">
                  <FeedbackLineProgress
                    rating={jsonData?.technically || 0}
                    name="Technically"
                  />
                </div>
                <div className="mt-2">
                  <FeedbackLineProgress
                    rating={jsonData?.Conceptually || 0}
                    name="Conceptually"
                  />
                </div>
                <div className="mt-2">
                  <FeedbackLineProgress
                    rating={jsonData?.graphically || 0}
                    name="Graphically"
                  />
                </div>
              </div>
              <div>
                <div className="mt-2">
                  <FeedbackLineProgress
                    rating={jsonData?.Practically || 0}
                    name="Practically"
                  />
                </div>
                <div className="mt-2">
                  <FeedbackLineProgress
                    rating={jsonData?.Theoretically || 0}
                    name="Theoretically"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );

  return (
    <div>
      {displaySModal && feedback}
      {loading && <Loader />}
      <Row className="pb-3 px-3">
        {(getAllFeedsGivenByCandidateData || []).map((item, index) => (
          <Col md="12" className="mt-4 cursor-pointer">
            <div className="d-flex bg-white rounded-2 shadow-sm give-feedback position-relative">
              <div className="p-3 d-flex justify-content-start feedback-request-message-container-25">
                <div className="d-flex">
                  <div>
                    <div className="d-flex mb-3 feedback-request-user-container gap-2 align-items-start">
                      <div>
                        {item?.profile_photo ? <img
                          alt=""
                          className="rounded-5 border border-1 my-2"
                          src={item?.profile_photo || Avatar}
                          height="45"
                          width="45"
                        /> : dummyImage(item?.first_name, item?.last_name, item?.candidate_name, "45px")}
                        <div className="d-flex justify-content-center align-items-center feedback-request-rectangle-copy-container">
                          <div className="Rectangle-Copy d-flex">
                            <img alt="" src={Level} height="5" width="7" />
                            <div className="text">5</div>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex flex-column">
                        <span className="fs-14">
                          {firstCap(item?.candidate_name)}
                        </span>
                        <span className="designation">{firstCap(item?.current_designation) || "UI Designer"} {item?.current_company_name ? `at ${item?.current_company_name}` : ''}</span>
                      </div>
                    </div>
                    <span className="feedback-request-date">
                      Feedback given on{" "}
                      {moment(item?.feedback_submit_date).format("DD MMM YYYY")}
                    </span>
                  </div>
                  <div className="vr mx-4"></div>
                </div>
              </div>
              <div className="d-flex flex-column justify-content-between feedback-request-message-container w-100 py-3">
                <div className="feedback-message">
                  Hi, {firstCap(item?.candidate_name)} and you{" "}
                  {item?.relation_with_request_user}. Could you please share
                  your feedback on '{item?.candidate_requested_skill}' skill?
                  Thanks!
                </div>
                <div className="d-flex align-self-end me-2">
                  <ButtonComponent
                    onClick={() => {
                      setData(item);
                      setDisplaySModal(true);
                    }}
                    className="give-feedback-btn ms-2"
                    name="VIEW FEEDBACK"
                  />
                </div>
              </div>
            </div>
          </Col>
        ))}

        {getAllFeedsGivenByCandidateData?.length === 0 && (
          <>
            <div
              style={{ marginTop: "80px" }}
              className="d-flex flex-column justify-content-center align-items-center"
            >
              <img alt="" src={NoFeedback} height={230} />
              <h6 className="my-4 no-feedback-text">
                You don't have any Feedback Given
              </h6>
            </div>
          </>
        )}
      </Row>
    </div>
  );
};

export default FeedbackGiven;
