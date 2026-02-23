import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Col, Row } from "reactstrap";
import { Avatar, NoFeedback } from "../../../assets";
import Loader from '../../../components/Loader/Loader';
import { getPendingConnection, getReceivedConnection, searchConnectionApi } from "../../../services/slices/connectionSlice";
import { dummyImage, firstCap } from "../../../utils/utils";

const ReceivedConnection = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { pendingConnection, receivedConnection, loading } = useSelector((state) => state?.connection);

    useEffect(() => {
        dispatch(getReceivedConnection());
        dispatch(getPendingConnection());
        // dispatch(searchConnectionApi({"user_name": "ra"}));
    }, [])

    return (
        <div>
            {loading && <Loader />}
            <div>
                <Row className=" align-items-center pb-3 px-3">
                    {(receivedConnection || []).map((item, index) => <Col key={index} md="3" className="mt-4 cursor-pointer">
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
                                    <span className="name single-line-css">{item?.first_name ? firstCap(item?.first_name + " " + item?.last_name) : firstCap(item?.user_name)}</span>
                                    <span className="designation text-center single-line-css">{item?.current_designation || "UI Designer"}</span>
                                </div>
                            </div>

                            <div className='d-flex justify-content-around text-center px-4 py-2'>
                                <div className='profile-score p-2 '>
                                    <div className='score'>
                                        {item?.profile_score || 0}
                                    </div>
                                    <div className='text'>
                                        Profile Score
                                    </div>
                                </div>
                                <div className='level p-2'>
                                    <div className='score'>
                                        1
                                    </div>
                                    <div className='text'>
                                        Level
                                    </div>
                                </div>
                            </div>

                            {/* <div className="p-3 d-flex justify-content-around">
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
                        </div> */}
                        </div>
                    </Col>)}

                    {receivedConnection?.length === 0 && pendingConnection?.length !== 0 && <div style={{ marginTop: "80px" }} className="d-flex flex-column justify-content-center align-items-center">
                        <img alt="" src={NoFeedback} height={230} />
                        <h6 className="my-4 no-feedback-text">You have not received any connection</h6>

                    </div>}
                </Row>
            </div>
        </div>
    )
}

export default ReceivedConnection