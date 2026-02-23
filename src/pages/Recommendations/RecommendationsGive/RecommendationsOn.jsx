import "rc-slider/assets/index.css";
import React, { useState } from 'react';
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Col, Input, Label, Modal, ModalBody, Row } from "reactstrap";
import { Emoji } from '../../../assets';
import Breadcrumbs from '../../../components/Breadcrumbs';
import ButtonComponent from "../../../components/Button/Button";
import Loader from "../../../components/Loader/Loader";
import { submitRecommendationReqApi } from "../../../services/slices/recommendationSlice";
import { firstCap } from "../../../utils/utils";
import InputTextArea from "../../../components/From/InputTextArea";
import { valid } from "semver";

const RecommendationsOn = () => {
    let { id } = useParams();
    const [modal, setModal] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [value, setValue] = useState("");

    const { loading } = useSelector((state) => state?.recommendation);

    let name = window.atob(id).split(",")[0];
    let data = window.atob(id).split(",")[1];

    const submitRecommendation = () => {
        dispatch(submitRecommendationReqApi({
            "row_id": data,
            "recommendation": value
        })).then((res) => res?.data?.status === 200 && setModal(true));
    }

    const congo = (
        <Modal
            isOpen={modal}
            toggle={() => {
                setModal(!modal);
            }}
            className="modal-dialog-centered modal-sm"
        >
            <ModalBody className="pb-3 px-sm-3 rec-congo-modal">
                <div
                    className="d-flex justify-content-center emogi-m"
                >
                    <img src={Emoji} height={80} width={80} alt="" />
                </div>
                <div className="congo-text my-3 text-center">
                    Thank you
                </div>
                <div className="d-flex justify-content-center align-items-center">

                    <div className="text-center congo-description">
                        Your recommendation has been sent successfully.
                    </div>
                </div>

                <div className="my-3 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        className="button-hurray"
                        name="HURRAY!"
                        onClick={() => navigate("/recommendations/give")}
                    />
                </div>

            </ModalBody>
        </Modal>
    )


    return (
        <div>
            {loading && <Loader />}
            {modal && congo}
            <Breadcrumbs
                breadCrumbParent={{ name: "Home", route: "/recommendations" }}
                breadCrumbParent2={{
                    name: "Recommendation",
                    route: "/recommendations",
                }}
                breadCrumbParent3={{
                    name: "Give Recommendation",
                    route: "/recommendations",
                }}
                breadCrumbActive={`Recommendation to ${firstCap(name)}`}
            />
            <div style={{ overflowY: "scroll" }}>
                <div className="px-4">
                    <h4 className="fw-bold px-4 py-4 mt-2">Recommendation to {firstCap(name)}</h4>
                </div>

                <div className='px-5 rec-slide give-rec'>
                    <Row>
                        <Col md="8">
                            <div style={{ marginTop: "10px" }} className="other-feedback-textarea">
                                <textarea placeholder="Your Recommendation" key="random1" name="displayName" className="other-feedback mt-2" onChange={(e) => setValue(e.target.value)} />
                            </div>
                        </Col>
                    </Row>
                </div>
            </div>

            <div className="survey-bottom">
                <div className="fixed-bottom">
                    <div className="py-3 px-5">
                        <hr className="w-100 my-4" />
                        <div className="d-flex justify-content-between send-request-btn">
                            <ButtonComponent
                                disabled={!value}
                                onClick={() => submitRecommendation()}
                                iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
                                className={`rounded-1 px-3 py-2 enable`}
                                name="Submit Recommendations"
                            />
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default RecommendationsOn
