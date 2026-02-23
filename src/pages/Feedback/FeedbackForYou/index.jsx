import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Nav, NavItem, NavLink } from "reactstrap";
import { CoinCounter, Dollar, NoFeedback } from "../../../assets";
import ButtonComponent from "../../../components/Button/Button";
import Loader from "../../../components/Loader/Loader";
import "../Feedback.scss";
import PendingFeedback from "./PendingFeedback";
import ReceivedFeedback from "./ReceivedFeedback";
import { getPendingFeedback } from "../../../services/slices/feedbackSlice";
import { getTokenForTaskApi } from "../../../services/slices/tokenSlice";
import { ButtonPrimary } from "../../../components/Buttons/Buttons";
import leftArrow from "../../../assets/images/survey/previous-arrow.png";
import rightArrow from "../../../assets/images/survey/next-arrow.png";

const FeedbackForYou = () => {
  const [active, setActive] = useState("1");
  const [selected, setSelected] = useState("all");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toggle = (tab) => {
    if (active !== tab) {
      setActive(tab);
    }
  };

  const { pendingFeedback, receivedFeedback, loading } = useSelector(
    (state) => state?.feedback
  );

  const [token, setToken] = useState(0);

  useEffect(() => {
    dispatch(getTokenForTaskApi({ task: "feedback_rating" })).then((res) =>
      setToken(res?.data?.response?.token_credits || 0)
    );
  }, []);

  return (
    <div>
      {loading && <Loader />}
      <div>
        <div className="pt-5 pb-3 px-3 d-flex justify-content-between flex-wrap">
          <h4 className="header-1">Feedback Given by your Connections</h4>

          {(receivedFeedback?.length !== 0 ||
            pendingFeedback?.length !== 0) && (
              <ButtonComponent
                className="ask-feedback"
                name="ASK FOR FEEDBACK"
                onClick={() => navigate("/feedback/your/ask-feedback")}
              />
            )}
        </div>
        {(receivedFeedback?.length !== 0 || pendingFeedback?.length !== 0) && (
          <div className="mx-3">
            <Nav className="mb-0 cursor-pointer feedback-nav">
              <NavItem>
                <NavLink
                  active={active === "1"}
                  onClick={() => {
                    toggle("1");
                  }}
                  className={`py-3 ${active === "1"
                    ? "text-primary feedback-nav-active"
                    : "text-secondary"
                    }`}
                >
                  <span className="ms-2">Feedback Received</span>
                  <span className="bg-primary bg-opacity-10 rounded-5 px-2 py-1 fs-12 ms-1">
                    {receivedFeedback?.length || 0}
                  </span>
                </NavLink>
              </NavItem>

              <NavItem className="ms-3">
                <NavLink
                  active={active === "2"}
                  onClick={() => {
                    toggle("2");
                  }}
                  className={`py-3 ${active === "2"
                    ? "text-primary feedback-nav-active"
                    : "text-secondary"
                    }`}
                >
                  <span className="ms-2">Feedback Pending</span>
                  <span className="bg-primary bg-opacity-10 rounded-5 px-2 py-1 fs-12 ms-1">
                    {pendingFeedback?.length || 0}
                  </span>
                </NavLink>
              </NavItem>
            </Nav>
            <div className="low-hr" />
          </div>
        )}

        <div className="requested-surveys-navigate-container past-projects-navigate-container">
          <img
            src={leftArrow}
            alt="arrow"
            className="rquested-survey-left-arrow requested-survey-arrow"
            onClick={() => {
              toggle("1");
            }}
          />
          {active === "1" ? (
            <ButtonPrimary
              rounded
              backgroundColor="blue-blue"
              title={`Feedback Received (${receivedFeedback?.length || 0})`}
            //   onClick={() => {
            //     toggle("1");
            //   }}
            />
          ) : (
            <ButtonPrimary
              rounded
              backgroundColor="blue-blue"
              title={`Feedback Pending (${pendingFeedback?.length || 0})`}
            //   onClick={() => {
            //     toggle("2");
            //   }}
            />
          )}
          <img
            src={rightArrow}
            alt="arrow"
            className="rquested-survey-right-arrow requested-survey-arrow"
            onClick={() => {
              toggle("2");
            }}
          />
        </div>
        {active === "1" ? <ReceivedFeedback /> : <PendingFeedback />}

        {receivedFeedback?.length === 0 && pendingFeedback?.length === 0 && (
          <>
            <div
              style={{ marginTop: "80px" }}
              className="d-flex flex-column justify-content-center align-items-center"
            >
              <img alt="" src={NoFeedback} height={230} />
              <h6 className="my-4 no-feedback-text">
                You don't have any Feedback
              </h6>

              <ButtonComponent
                className="ask-feedback"
                name="ASK FOR FEEDBACK"
                onClick={() => navigate("/feedback/your/ask-feedback")}
              />
            </div>
            <div className="feedback-bottom">
              <div className="fixed-bottom">
                <div className="d-flex justify-content-end pb-2 pe-4 ask-feedback-madhuri-container">
                  <div className="rounded-2 shadow-sm bg-white d-flex">
                    <div className="px-2 py-4">
                      <span className="ms-2">Give or receive </span>
                      <span className="feedback-count">10</span> Feedback & earn{" "}
                      <img
                        className="my-auto"
                        src={Dollar}
                        height={15}
                        alt=""
                      />{" "}
                      <span className="coin-count">{token}</span>
                    </div>
                    <img
                      className="ms-5 me-3"
                      src={CoinCounter}
                      height={90}
                      alt=""
                      style={{ marginTop: "-21px" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FeedbackForYou;
