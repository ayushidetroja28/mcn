import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Modal, ModalBody, Row } from "reactstrap";
import { Avatar, NoFeedback } from "../../../assets";
import ButtonComponent from "../../../components/Button/Button";
import Loader from "../../../components/Loader/Loader";
import {
  acceptConnectionReq,
  getConnectionFromOtherUserApi,
  rejectConnectionReq
} from "../../../services/slices/connectionSlice";
import { dummyImage, firstCap } from "../../../utils/utils";

const ConnectionRequestList = () => {
  const [modal, setModal] = useState(false);
  const [acceptModal, setAcceptModal] = useState(false);
  const [id, setId] = useState();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useState(() => {
    dispatch(getConnectionFromOtherUserApi());
  }, []);

  const { giveConnectionData, loading } = useSelector(
    (state) => state?.connection
  );

  const cancelRequest = (id) => {
    setModal(false);
    dispatch(rejectConnectionReq({
      "to_user_name": id?.user_name,
      "status": "Rejected"
    })).then(
      (res) => dispatch(getConnectionFromOtherUserApi())
    );
  };
  const acceptRequest = (id) => {
    setAcceptModal(false);
    dispatch(acceptConnectionReq({
      "to_user_name": id?.user_name,
      "status": "Accepted"
    })).then(
      (res) => dispatch(getConnectionFromOtherUserApi())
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
      <ModalBody className="pb-3 px-sm-3 feedback-congo-modal give-feedback">
        {/* <div
                    className="d-flex justify-content-center emogi-m"
                >
                    <img src={Emoji} height={80} width={80} alt="" />
                </div> */}
        <div className="modal-name my-3 text-start">Confirmation</div>
        <div className="text-start modal-description">
          Are you sure you want to ignore{" "}
          <span className="sub-text">{id?.candidate_requested_skill}</span>{" "}
          connection request?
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
            onClick={() => cancelRequest(id)}
          />
        </div>
      </ModalBody>
    </Modal>
  );

  const accept_confirmation = (
    <Modal
      isOpen={acceptModal}
      toggle={() => {
        setAcceptModal(!acceptModal);
      }}
      className="modal-dialog-centered modal-md confirmation-modal"
    >
      <ModalBody className="pb-3 px-sm-3 feedback-congo-modal give-feedback">
        <div className="modal-name my-3 text-start">Confirmation</div>
        <div className="text-start modal-description">
          Are you sure you want to accept{" "}
          <span className="sub-text">{id?.candidate_requested_skill}</span>{" "}
          connection request?
        </div>

        <div className="mt-4 d-flex justify-content-end align-items-end">
          <ButtonComponent
            className="cancel-btn"
            name="CANCEL"
            color="white"
            variant="outline-primary"
            onClick={() => setAcceptModal(false)}
          />
          <ButtonComponent
            className="confirm-btn ms-2"
            name="CONFIRM"
            onClick={() => acceptRequest(id)}
          />
        </div>
      </ModalBody>
    </Modal>
  );

  return (
    <div>
      {modal && confirmation}
      {acceptModal && accept_confirmation}
      {loading && <Loader />}
      <Row className="pb-3 px-3">
        {(giveConnectionData || []).map((item, index) => (
          <div key={index} md="3" className="mt-4 gap-3 d-flex flex-wrap">
            <div className="bg-white rounded-2 shadow-sm select-connection">
              <div className="p-3">
                <div className="d-flex flex-column justify-content-center align-items-center">
                  {item?.profile_photo ? <img
                    alt=""
                    className="rounded-5 border border-1 my-2"
                    src={item?.profile_photo || Avatar}
                    height="54"
                    width="54"
                  /> : dummyImage(item?.first_name, item?.last_name, item?.user_name, "54px")}
                  <span className="name single-line-css">
                    {item?.first_name ? firstCap(item?.first_name + " " + item?.last_name) : firstCap(item?.user_name)}
                  </span>
                  <span className="designation text-center single-line-css">
                    {item?.current_designation || "UI Designer"}
                  </span>
                </div>
              </div>

              <div className="d-flex justify-content-around text-center px-4 py-2">
                <div className="profile-score p-2 ">
                  <div className="score">{item?.profile_score || 0}</div>
                  <div className="text">Profile Score</div>
                </div>
                <div className="level p-2">
                  <div className="score">1</div>
                  <div className="text">Level</div>
                </div>
              </div>

              <div className="p-3 d-flex justify-content-around">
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
                  className="give-feedback-btn ms-2"
                  name="ACCEPT"
                  onClick={() => {
                    setId(item);
                    setAcceptModal(true);
                  }}
                />
              </div>
            </div>
            {/* <div className="bg-white rounded-2 shadow-sm give-feedback position-relative">

                        <div className="p-3 d-flex justify-content-start ">
                            <div className='d-flex'>
                                <div>
                                    <div className="d-flex mb-3">
                                        <div>
                                            <img
                                                alt=""
                                                className="rounded-5"
                                                src={item?.profile_photo || Avatar}
                                                height="45"
                                                width="45"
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
                                        <div className="d-flex flex-column ms-3">
                                            <span className="fs-14">{firstCap(item?.first_name + " " + item?.last_name)}</span>
                                            <span className="designation">{firstCap(item?.current_designation || "-")}</span>
                                        </div>
                                    </div>
                                    <span className="feedback-request-date">Requested on {moment(item?.date).format("DD MMM YYYY")}</span>
                                </div>
                                <div className='vr mx-4'>
                                </div>
                                <div className='d-flex flex-column'>
                                    <span className='email'> {item?.email}</span>
                                    <span className='profile-score'>Profile Score : <span className='email'>{item?.profile_score}</span></span>
                                </div>
                            </div>
                        </div>
                        <div className="d-flex bottom-button position-absolute">
                            <ButtonComponent
                                className="ignore-btn"
                                name="IGNORE"
                                color="white"
                                variant="outline-primary"
                                onClick={() => { setId(item); setModal(true) }}
                            />
                            <ButtonComponent
                                className="give-feedback-btn ms-2"
                                name="ACCEPT"
                                onClick={() => { setId(item); setAcceptModal(true) }}
                            />
                        </div>
                    </div> */}
          </div>
        ))}
        {giveConnectionData?.length === 0 && (
          <>
            <div
              style={{ marginTop: "80px" }}
              className="d-flex flex-column justify-content-center align-items-center"
            >
              <img alt="" src={NoFeedback} height={230} />
              <h6 className="my-4 no-feedback-text">
                You do not have any Connection Request
              </h6>
            </div>
          </>
        )}
      </Row>
    </div>
  );
};

export default ConnectionRequestList;
