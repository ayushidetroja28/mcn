import moment from 'moment';
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { ButtonToggle, Col, Row } from "reactstrap";
import { Avatar, ConnectionGreen, Level, NoRecommendations } from "../../../assets";
import Loader from '../../../components/Loader/Loader';
import { getReceivedRecommendation, updateRecommendation } from "../../../services/slices/recommendationSlice";
import { dummyImage, firstCap } from "../../../utils/utils";

const ReceivedRecommendations = () => {
    const dispatch = useDispatch();

    const { pendingRecommendation, receivedRecommendation, loading } = useSelector((state) => state?.recommendation);

    useEffect(() => {
        dispatch(getReceivedRecommendation());
    }, [])

    const update = (e, id) => {
        dispatch(updateRecommendation({
            "show_data": e,
            "row_id": id
        })).then((res) => res?.data?.status === 200 && dispatch(getReceivedRecommendation()));
    }

    return (
        <div>
            {loading && <Loader />}
            <div>
                <Row className="justify-content-between align-items-center pb-3 px-3">
                    {(receivedRecommendation || []).map((item, index) => <Col key={index} md="12" className="mt-4">
                        <div className="bg-white rounded-2 shadow-sm give-rec position-relative">

                            <div className="p-3 d-flex justify-content-start ">
                                <div style={{ width: "100%" }}>
                                    <div className="d-flex justify-content-between">
                                        <div className="d-flex">
                                            {item?.profile_photo ? <img
                                                alt=""
                                                className="rounded-5 border border-1 my-2"
                                                src={item?.profile_photo || Avatar}
                                                height="45"
                                                width="45"
                                            /> : dummyImage(item?.first_name, item?.last_name, "", "45px")}
                                            <div className="d-flex flex-column ms-3">
                                                <span className="d-flex">
                                                    <span className="fs-14">{firstCap(item?.first_name + " " + item?.last_name) || "Shivangi Joshi"}</span>

                                                    <div className="ms-2 Rectangle-Copy d-flex">
                                                        <img
                                                            alt=""
                                                            src={Level}
                                                            height="5"
                                                            width="7"
                                                        /><div className="text">
                                                            5
                                                        </div>
                                                    </div>
                                                </span>
                                                <span className="designation">{firstCap(item?.current_designation) || "UI Designer"} {item?.current_company_name ? `at ${item?.current_company_name}` : ''}</span>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="d-flex">
                                                <img className="my-auto me-3" alt="" src={ConnectionGreen} height={24} />
                                                <div className='rec-worked'>{item?.relation_with_request_user || "Worked on same project"}</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='rec-message my-3'>
                                        {item?.recommendation || ""}
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <span className="rec-request-date mt-auto">Received on {moment(item?.date).format("DD MMM YYYY")}</span>

                                        {/* <div>
                                            <div className="d-flex rec-switch">
                                                <span className="show-in-profile me-2">Show in your profile</span>
                                                <label class="switch">
                                                    <input type="checkbox" checked={item?.show_in_profile === 1 ? true : false} onChange={(e) => update(e.target.checked, item?.id)} />
                                                    <span class="slider round"></span>
                                                </label>
                                            </div>
                                        </div> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Col>)}

                    {receivedRecommendation?.length === 0 && pendingRecommendation?.length !== 0 && <div style={{ marginTop: "80px" }} className="d-flex flex-column justify-content-center align-items-center">
                        <img alt="" src={NoRecommendations} height={230} />
                        <h6 className="my-4 no-rec-text">You have not received any recommendations</h6>

                    </div>}
                </Row>
            </div>
        </div >
    )
}

export default ReceivedRecommendations