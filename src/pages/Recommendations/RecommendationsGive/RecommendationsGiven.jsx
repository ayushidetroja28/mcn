import moment from "moment";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Col, Modal, ModalBody, Row } from "reactstrap";
import {
  Avatar,
  CloseIcon,
  ConnectionYellow,
  Level,
  NoRecommendations,
} from "../../../assets";
import ButtonComponent from "../../../components/Button/Button";
import Loader from "../../../components/Loader/Loader";
import { getGivenRecommendationApi } from "../../../services/slices/recommendationSlice";
import { dummyImage, firstCap } from "../../../utils/utils";

const RecommendationsGiven = () => {
  const [displaySModal, setDisplaySModal] = useState(false);
  const [data, setData] = useState();
  const dispatch = useDispatch();

  const { givenRecommendationData, loading } = useSelector(
    (state) => state?.recommendation
  );

  useEffect(() => {
    dispatch(getGivenRecommendationApi());
  }, []);

  const rec = (
    <Modal
      isOpen={displaySModal}
      toggle={() => {
        setDisplaySModal(!displaySModal);
      }}
      className="modal-dialog-centered modal-md rec-info-modal give-rec"
    >
      <ModalBody className="p-0">
        <div className="d-flex justify-content-between px-3 pt-4">
          <div className="modal-name">Recommendation</div>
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
          <div className="rec">
            <div>
              <div className="d-flex justify-content-between">
                <div className="d-flex">
                  {data?.profile_photo ? <img
                    alt=""
                    className="rounded-5 border border-1 my-2"
                    src={data?.profile_photo || Avatar}
                    height="45"
                    width="45"
                  /> : dummyImage(data?.first_name, data?.last_name, data?.request_user_details, "45px")}
                  <div className="d-flex flex-column ms-3">
                    <span className="d-flex">
                      <span className="fs-14">
                        {firstCap(data?.candidate_name) || "Shivangi Joshi"}
                      </span>

                      <div className="ms-2 Rectangle-Copy d-flex">
                        <img alt="" src={Level} height="5" width="7" />
                        <div className="text">5</div>
                      </div>
                    </span>
                    <span className="designation">
                      {firstCap(data?.current_designation) || "UI Designer"} at
                      company name
                    </span>
                  </div>
                </div>
                <div>
                  <div className="d-flex">
                    <img
                      className="my-auto me-3"
                      alt=""
                      src={ConnectionYellow}
                      height={24}
                    />
                    <div className="rec-worked">
                      {data?.relation_with_request_user ||
                        "Worked on same project"}
                    </div>
                  </div>
                </div>
              </div>
              <div className="rec-message my-3">{data?.recommendation}</div>
              <div className="d-flex justify-content-between">
                <span className="rec-request-date mt-auto">
                  Recommended on{" "}
                  {moment(data?.submitted_at).format("DD MMM YYYY")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );

  return (
    <div>
      {displaySModal && rec}
      {loading && <Loader />}
      <Row className="pb-3 px-3">
        {(givenRecommendationData || []).map((item, index) => (
          <Col md="12" className="mt-4 cursor-pointer">
            <div className="d-flex bg-white rounded-2 shadow-sm give-rec position-relative">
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
                        /> : dummyImage("", "", item?.candidate_name, "45px")}
                        <div className="d-flex justify-content-center align-items-center feedback-request-rectangle-copy-container">
                          <div className="Rectangle-Copy d-flex">
                            <img alt="" src={Level} height="5" width="7" />
                            <div className="text">5</div>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex flex-column mx-3">
                        <span className="fs-12">{firstCap(item?.candidate_name)}</span>
                        <span className="designation">{firstCap(item?.current_designation) || "UI Designer"} {item?.current_company_name ? `at ${item?.current_company_name}` : ''}</span>
                      </div>
                    </div>
                    <span className="rec-request-date">
                      Recommended on{" "}
                      {moment(item?.submitted_at).format("DD MMM YYYY")}
                    </span>
                  </div>
                  <div className="vr mx-4"></div>
                </div>
              </div>
              <div className="d-flex flex-column justify-content-between feedback-request-message-container w-100 py-3">
                <div className="rec-message">
                  Hi, {firstCap(item?.candidate_name)} and you{" "}
                  {item?.relation_with_request_user}. Could you give
                  Recommendation? Thanks!
                </div>
                <div className="align-self-end d-flex gap-1 flex-wrap me-3">
                  <ButtonComponent
                    onClick={() => {
                      setData(item);
                      setDisplaySModal(true);
                    }}
                    className="give-rec-btn ms-2"
                    name="VIEW RECOMMENDATION"
                  />
                </div>
              </div>
            </div>
          </Col>
        ))}

        {givenRecommendationData?.length === 0 && (
          <>
            <div
              style={{ marginTop: "80px" }}
              className="d-flex flex-column justify-content-center align-items-center"
            >
              <img alt="" src={NoRecommendations} height={230} />
              <h6 className="my-4 no-rec-text">
                You do not have any Recommendation Given
              </h6>
            </div>
          </>
        )}
      </Row>
    </div>
  );
};

export default RecommendationsGiven;
