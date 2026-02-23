import moment from 'moment';
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Col, Modal, ModalBody, Row } from "reactstrap";
import { Avatar, Level, NoFeedback } from "../../../assets";
import ButtonComponent from "../../../components/Button/Button";
import Loader from '../../../components/Loader/Loader';
import { cancelFeedbackReq, getPendingFeedback } from "../../../services/slices/feedbackSlice";
import { dummyImage, firstCap } from "../../../utils/utils";
import { useState } from 'react';

const PendingFeedback = () => {
    const dispatch = useDispatch();
    const [modal, setModal] = useState(false);
    const [id, setId] = useState();

    const { pendingFeedback, receivedFeedback, loading } = useSelector((state) => state?.feedback);

    useEffect(() => {
        dispatch(getPendingFeedback());
    }, [])

    const cancelRequest = (id) => {
        setModal(false);
        dispatch(cancelFeedbackReq({
            "feedback_status": -3,
            "row_id": id
        })).then((res) => res?.data?.status === 200 && dispatch(getPendingFeedback()))
    }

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
                <div className="modal-name my-3 text-start">
                    Confirmation
                </div>
                <div className="text-start modal-description">
                    Are you sure you want to cancel <span className='sub-text'>{id?.candidate_requested_skill}</span> feedback request?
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
    )

    return (
        <div>
            {loading && <Loader />}
            {modal && confirmation}
            <div>
                <Row className="pb-3 px-3 match-height">
                    {(pendingFeedback || []).map((item, index) => <Col key={index} md="3" className="mt-4 cursor-pointer">
                        <div className="bg-white rounded-2 shadow-sm feedback h-100  my-auto" style={{ maxWidth: "240px" }}>
                            <div className="bg-primary rounded-top feedback-name-bg p-3 fs-14 text-dark">
                                <span className="fs-14 single-line-css">{firstCap(item?.candidate_requested_skill) || "Low Fidelity"}</span>
                            </div>
                            <div className="p-3 my-auto h-100 ">
                                <div className="d-flex mb-3">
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
                                        <span className="fs-12">{firstCap(item?.request_user_details)}</span>
                                        <span className="designation">{firstCap(item?.current_designation) || "UI Designer"} {item?.current_company_name ? `at ${item?.current_company_name}` : ''}</span>
                                    </div>
                                </div>
                                <span className="feedback-request-date">Feedback requested on {moment(item?.date).format("DD MMM YYYY")}</span>
                                <div className="mt-3 d-flex justify-content-center align-items-center">
                                    <ButtonComponent
                                        className="cancel-request w-100"
                                        name="CANCEL REQUEST"
                                        onClick={() => { setId(item); setModal(true) }}
                                    />
                                </div>
                            </div>
                        </div>
                    </Col>)}
                    {receivedFeedback?.length !== 0 && pendingFeedback?.length === 0 && <div style={{ marginTop: "80px" }} className="d-flex flex-column justify-content-center align-items-center">
                        <img alt="" src={NoFeedback} height={230} />
                        <h6 className="my-4 no-feedback-text">You don’t have any feedback pending</h6>

                    </div>}
                </Row>
            </div>
        </div>
    )
}

export default PendingFeedback