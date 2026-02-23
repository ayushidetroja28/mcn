import moment from "moment";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Col, Modal, ModalBody, Row } from "reactstrap";
import { Avatar, Level, NoRecommendations } from "../../../assets";
import ButtonComponent from "../../../components/Button/Button";
import Loader from "../../../components/Loader/Loader";
import {
  cancelRecommendationReq,
  getGivenRecommendationApi,
  getRecommendationFromOtherUserApi,
} from "../../../services/slices/recommendationSlice";
import { dummyImage, firstCap } from "../../../utils/utils";

const RecommendationsRequest = () => {
  const [modal, setModal] = useState(false);
  const [id, setId] = useState();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useState(() => {
    dispatch(getRecommendationFromOtherUserApi());
    dispatch(getGivenRecommendationApi());
  }, []);

  const { giveRecommendationData, loading } = useSelector(
    (state) => state?.recommendation
  );

  const cancelRequest = (id) => {
    setModal(false);
    dispatch(
      cancelRecommendationReq({
        recommendation_status: -1,
        id: id,
      })
    ).then(
      (res) =>
        res?.data?.status === 200 &&
        dispatch(getRecommendationFromOtherUserApi())
    );
  };

  const confirmation = (
    <Modal
      isOpen={modal}
      toggle={() => {
        setModal(!modal);
      }}
      className="modal-dialog-centered modal-md confirmation-modal"
    >
      <ModalBody className="pb-3 px-sm-3 rec-congo-modal give-rec">
        {/* <div
                    className="d-flex justify-content-center emogi-m"
                >
                    <img src={Emoji} height={80} width={80} alt="" />
                </div> */}
        <div className="modal-name my-3 text-start">Confirmation</div>
        <div className="text-start modal-description">
          Are you sure you want to ignore recommendation request?
        </div>

        <div className="mt-4 d-flex justify-content-end align-items-end">
          <ButtonComponent
            className="cancel-btn"
            name="CANCEL"
            color="white"
            variant="outline-primary"
            onClick={() => setModal(false)}
          />
          <ButtonComponent
            className="confirm-btn ms-2"
            name="CONFIRM"
            onClick={() => cancelRequest(id?.id)}
          />
        </div>
      </ModalBody>
    </Modal>
  );

  return (
    <div>
      {modal && confirmation}
      {loading && <Loader />}
      <Row className="pb-3 px-3">
        {(giveRecommendationData || []).map((item, index) => (
          <Col key={index} md="12" className="mt-4 cursor-pointer">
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
                        /> : dummyImage(item?.first_name, item?.last_name, item?.request_user_details, "45px")}
                        <div className="d-flex justify-content-center align-items-center feedback-request-rectangle-copy-container">
                          <div className="Rectangle-Copy d-flex">
                            <img alt="" src={Level} height="5" width="7" />
                            <div className="text">5</div>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex flex-column ms-3">
                        <span className="fs-12">{item?.first_name ? (firstCap(item?.first_name + " " + item?.last_name)) : firstCap(item?.request_user_details)}</span>
                        <span className="designation">{firstCap(item?.current_designation) || "UI Designer"} {item?.current_company_name ? `at ${item?.current_company_name}` : ''}</span>
                      </div>
                    </div>
                    <span className="rec-request-date">
                      Requested on {moment(item?.date).format("DD MMM YYYY")}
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
                    className="ignore-btn"
                    name="IGNORE"
                    color="white"
                    variant="outline-primary"
                    onClick={() => {
                      setId(item);
                      setModal(true);
                    }}
                  />
                  <ButtonComponent
                    className="give-rec-btn"
                    name="GIVE RECOMMENDATION"
                    onClick={() =>
                      navigate(
                        `/recommendations/give/${window.btoa([
                          item?.candidate_name,
                          item?.id,
                        ])}`
                      )
                    }
                  />
                </div>
              </div>
            </div>
          </Col>
        ))}
        {giveRecommendationData?.length === 0 && (
          <>
            <div
              style={{ marginTop: "80px" }}
              className="d-flex flex-column justify-content-center align-items-center"
            >
              <img alt="" src={NoRecommendations} height={230} />
              <h6 className="my-4 no-rec-text">
                You do not have any Recommendations Request
              </h6>
            </div>
          </>
        )}
      </Row>
    </div>
  );
};

export default RecommendationsRequest;
