import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Col, Row } from "reactstrap";
import { NoFeedback } from "../../../assets";
import FeedbackCircleProgress from "../../../components/FeedbackCircleProgress";
import FeedbackLineProgress from "../../../components/FeedbackLineProgress";
import Loader from '../../../components/Loader/Loader';
import { getReceivedFeedback } from "../../../services/slices/feedbackSlice";
import { firstCap } from "../../../utils/utils";

const ReceivedFeedback = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { pendingFeedback, receivedFeedback, loading } = useSelector((state) => state?.feedback);

    useEffect(() => {
        dispatch(getReceivedFeedback());
    }, [])

    return (
        <div>
            {loading && <Loader />}
            <div>
                <Row className="justify-content-between align-items-center pb-3 px-3">
                    {(receivedFeedback || []).map((item, index) => <Col key={index} md="6" className="mt-4 cursor-pointer" onClick={() => navigate(`/feedback/your/${item?.candidate_requested_skill}`)}>
                        <div className="bg-white rounded-2 shadow-sm px-4 py-3 feedback">
                            <span className="fw-bold fs-14">{`${firstCap(item?.candidate_requested_skill)} ${item?.count ? `(${item?.count})` : ``}`}</span>
                            <div className="d-flex justify-content-between my-2 flex-wrap">
                                <div className="my-auto ">
                                    <FeedbackCircleProgress rating={item?.avg_feedback || 0} />
                                </div>
                                <div>
                                    <div className="mt-2">
                                        {/* {item?.feedbacks} */}
                                        <FeedbackLineProgress rating={item?.feedbacks?.technically || 0} name="Technically" />
                                    </div>
                                    <div className="mt-2">
                                        <FeedbackLineProgress rating={item?.feedbacks?.Conceptually || 0} name="Conceptually" />
                                    </div>
                                    <div className="mt-2">
                                        <FeedbackLineProgress rating={item?.feedbacks?.graphically || 0} name="Graphically" />
                                    </div>
                                </div>
                                <div>
                                    <div className="mt-2">
                                        <FeedbackLineProgress rating={item?.feedbacks?.Practically || 0} name="Practically" />
                                    </div>
                                    <div className="mt-2">
                                        <FeedbackLineProgress rating={item?.feedbacks?.Theoretically || 0} name="Theoretically" />
                                    </div>
                                </div>
                            </div>

                            <div className="connection-name mt-3">
                                {item?.feedback_names ? <>{firstCap(item?.feedback_names[0])} {item?.feedback_names?.length > 1 && `and ${item?.feedback_names?.length - 1} connections`} <span className="sub-text">have given you feedback</span></> : <span className="text-white">ddd</span>}
                            </div>
                        </div>
                    </Col>)}

                    {receivedFeedback?.length === 0 && pendingFeedback?.length !== 0 && <div style={{ marginTop: "80px" }} className="d-flex flex-column justify-content-center align-items-center">
                        <img alt="" src={NoFeedback} height={230} />
                        <h6 className="my-4 no-feedback-text">You have not received any feedback</h6>

                    </div>}
                </Row>
            </div>
        </div>
    )
}

export default ReceivedFeedback