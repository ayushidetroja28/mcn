import "rc-slider/assets/index.css";
import React, { useState } from 'react';
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { AskFeedbackGirl, Emoji, ThumbsUp } from '../../assets';
import Breadcrumbs from '../../components/Breadcrumbs';
import ButtonComponent from "../../components/Button/Button";
import FeedbackSlider from '../../components/FeedbackSlider/FeedbackSlider';
import Loader from "../../components/Loader/Loader";
import { submitFeedbackReqApi } from "../../services/slices/feedbackSlice";
import { firstCap } from "../../utils/utils";
import { Modal, ModalBody } from "reactstrap";

const FeedbackOn = () => {
    let { id } = useParams();
    const [modal, setModal] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [graphically, setGraphically] = useState(1);
    const [technically, setTechnically] = useState(1);
    const [practically, setPractically] = useState(1);
    const [conceptually, setConceptually] = useState(1);
    const [theoretically, setTheoretically] = useState(1);

    const { loading } = useSelector((state) => state?.feedback);

    let name = window.atob(id).split(",")[0];
    let skill = window.atob(id).split(",")[1];
    let data = window.atob(id).split(",")[2];

    const submitFeedback = () => {
        dispatch(submitFeedbackReqApi({
            "feedback": {
                "technically": technically,
                "Practically": practically,
                "Conceptually": conceptually,
                "Theoretically": theoretically,
                "graphically": graphically,
            },
            "row_id": data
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
            <ModalBody className="pb-3 px-sm-3 feedback-congo-modal">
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
                        Your feedback has been sent successfully.
                    </div>
                </div>

                <div className="my-3 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        className="button-hurray"
                        name="HURRAY!"
                        onClick={() => navigate("/feedback/give")}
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
                breadCrumbParent={{ name: "Home", route: "/survey" }}
                breadCrumbParent2={{
                    name: "Feedback",
                    route: "/survey",
                }}
                breadCrumbParent3={{
                    name: "Give Feedback",
                    route: "/survey",
                }}
                breadCrumbActive={`Feedback to ${firstCap(name)}`}
            />
            <div style={{ overflowY: "scroll" }}>
                <div className="px-4">
                    <h4 className="fw-bold px-3 py-4 mt-2">Feedback to {firstCap(name)} on {firstCap(skill)}</h4>
                </div>

                <div className='px-5 feedback-slide'>
                    <div>
                        <FeedbackSlider setValue={setTechnically} name="Technically" />
                    </div>
                    <div style={{ marginTop: "60px" }}>
                        <FeedbackSlider setValue={setPractically} name="Practically" />
                    </div>
                    <div style={{ marginTop: "60px" }}>
                        <FeedbackSlider setValue={setConceptually} name="Conceptually" />
                    </div>
                    <div style={{ marginTop: "60px" }}>
                        <FeedbackSlider setValue={setTheoretically} name="Theoretically" />
                    </div>
                    <div style={{ marginTop: "60px" }}>
                        <FeedbackSlider setValue={setGraphically} name="Graphically" />
                    </div>
                </div>
            </div>

            <div className="survey-bottom">
                <div className="fixed-bottom">
                    <div className="py-3 px-5">
                        <hr className="w-100 my-4" />
                        <div className="d-flex justify-content-between send-request-btn">
                            <ButtonComponent
                                onClick={() => submitFeedback()}
                                iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
                                className={`rounded-1 px-3 py-2 enable`}
                                name="Submit Feedback"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="feedback-on-bottom">
                <div className="fixed-bottom">
                    <div className='position-relative'>
                        <div className='d-flex justify-content-end'>
                            <img className="me-3" src={AskFeedbackGirl} height={90} alt="" />
                        </div>
                        <div className="d-flex justify-content-end pb-2 pe-4 position-absolute pop-up">
                            <div className="rounded-2 shadow-sm bg-white d-flex flex-column">
                                <img className="mt-2" src={ThumbsUp} height={20} alt="" />
                                <div className="px-2 pb-4 pt-2 text-center">
                                    Drag the slider to rate
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FeedbackOn