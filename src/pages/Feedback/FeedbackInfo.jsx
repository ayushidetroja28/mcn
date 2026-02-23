import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Rating } from "react-simple-star-rating";
import { Col, Modal, ModalBody, Row } from "reactstrap";
import { Avatar, CloseIcon, Level } from "../../assets";
import Breadcrumbs from "../../components/Breadcrumbs";
import ButtonComponent from "../../components/Button/Button";
import FeedbackCircleProgress from "../../components/FeedbackCircleProgress";
import FeedbackLineProgress from "../../components/FeedbackLineProgress";
import { useDispatch, useSelector } from "react-redux";
import { getReceivedFeedsOnSkillName } from "../../services/slices/feedbackSlice";
import moment from "moment";
import { firstCap } from "../../utils/utils";
import Loader from "../../components/Loader/Loader";

const FeedbackInfo = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [displaySModal, setDisplaySModal] = useState(false);
  const [data, setData] = useState();
  const [jsonData, setJSONData] = useState();
  let { skill } = useParams();

  useEffect(() => {
    dispatch(
      getReceivedFeedsOnSkillName({
        skill_name: skill,
      })
    );
  }, []);

  const { receivedFeedsOnSkillName, loading } = useSelector(
    (state) => state?.feedback
  );

  const { candidateProfileData } = useSelector((state) => state.auth);

  useEffect(() => {
    data && setJSONData(JSON.parse(data?.feedback));
  }, [data]);

  const dummyImage = (firstname, last_name) => {
    return firstname?.charAt(0)?.toUpperCase() + last_name?.charAt(0)?.toUpperCase() || "M"
  }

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
          <div className="d-flex justify-content-between">
            <div className="d-flex">
              <div>
                {data?.profile_photo ? <img
                  alt=""
                  className="rounded-5 border border-1 my-2"
                  src={data?.profile_photo || Avatar}
                  height="30"
                  width="30"
                /> : dummyImage(data?.first_name, data?.last_name, data?.request_user_details, "30px")}
                <div className="d-flex justify-content-center align-items-center">
                  <div className="Rectangle-Copy d-flex">
                    <img alt="" src={Level} height="5" width="7" />
                    <div className="text">{data?.level || 0}</div>
                  </div>
                </div>
              </div>
              <div className="d-flex flex-column mx-3">
                <span className="fs-12">
                  {data?.first_name ? (firstCap(data?.first_name) + " " + firstCap(data?.last_name)) : firstCap(data?.request_user_details || "-")}
                </span>
                <span className="designation">{firstCap(data?.current_designation) || "UI Designer"} {data?.current_company_name ? `at ${data?.current_company_name}` : ''}</span>
              </div>
            </div>
            <div className="mb-auto me-3">
              <div className="feedback-request-date">Feedback requested on</div>
              <div className="feedback-date">
                {moment(data?.feedback_req_createdate).format("DD MMM YYYY")}
              </div>
            </div>
            <div className="mb-auto">
              <div className="feedback-worked">
                {data?.relation_with_request_user || "Worked on same project"}
              </div>
            </div>
          </div>

          <hr className="my-4" />

          <div className="feedback">
            <div className="d-flex justify-content-between my-2">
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

            {/* <div className="connection-name mt-3">
                            Annie Gerow and 2 connections <span className="sub-text">have given you feedback</span>
                        </div> */}
          </div>
        </div>
      </ModalBody>
    </Modal>
  );

  return (
    <div>
      {loading && <Loader />}

      {displaySModal && feedback}
      <Breadcrumbs
        breadCrumbParent={{ name: "Home", route: "/survey" }}
        breadCrumbParent2={{
          name: "Feedback",
          route: "/survey",
        }}
        breadCrumbParent3={{
          name: "Feedback for you",
          route: "/survey",
        }}
        breadCrumbActive={`Feedback on ${firstCap(skill)}`}
      />
      <div className="px-4">
        <h4 className="fw-bold px-3 pt-4 pb-2 mt-2">
          Feedback on {firstCap(skill)}
        </h4>

        <Row className="pb-3 px-3">
          {(receivedFeedsOnSkillName || []).map((item, index) => (
            <Col key={index} md="3" className="mt-3 cursor-pointer">
              <div className="bg-white rounded-2 shadow-sm feedback-info-only">
                <div className="bg-primary rounded-top feedback-name-bg  p-3 fs-14 text-dark">
                  <div className="d-flex">
                    <div>
                      {item?.profile_photo ? <img
                        alt=""
                        className="rounded-5 border border-1 my-2"
                        src={item?.profile_photo || Avatar}
                        height="30"
                        width="30"
                      /> : dummyImage(item?.first_name, item?.last_name, item?.request_user_details, "30px")}
                      <div className="d-flex justify-content-center align-items-center">
                        <div className="Rectangle-Copy d-flex">
                          <img alt="" src={Level} height="5" width="7" />
                          <div className="text">{item?.level || 0}</div>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex flex-column mx-3">
                      <span className="fs-12 single-line-css">
                        {item?.first_name ? (firstCap(item?.first_name) + " " + firstCap(item?.last_name)) : firstCap(item?.request_user_details || "-")}
                      </span>
                      <span className="designation">{firstCap(item?.current_designation) || "UI Designer"} {item?.current_company_name ? `at ${item?.current_company_name}` : ''}</span>
                    </div>
                  </div>
                </div>
                <div className="p-3">
                  <div className="mb-2">
                    <div className="rating-text">Ratings</div>
                    <div className="d-flex">
                      <div className="rating me-3">
                        {item?.feedback_average || 0}
                      </div>
                      <div className="my-auto">
                        <Rating
                          readonly
                          allowFraction
                          initialValue={item?.feedback_average || 0}
                          size={20}
                        />
                      </div>
                    </div>
                  </div>
                  <span className="feedback-request-date">
                    Feedback requested on{" "}
                    {moment(item?.feedback_req_createdate).format(
                      "DD MMM YYYY"
                    )}
                  </span>
                  <div className="mt-2 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                      onClick={() => {
                        setData(item);
                        setDisplaySModal(true);
                      }}
                      className="view-feedback w-100"
                      name="VIEW FEEDBACK"
                    />
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default FeedbackInfo;
