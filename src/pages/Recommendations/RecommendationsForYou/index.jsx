import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Nav, NavItem, NavLink } from "reactstrap";
import { CoinCounter, Dollar, NoRecommendations } from "../../../assets";
import ButtonComponent from "../../../components/Button/Button";
import Loader from "../../../components/Loader/Loader";
import PendingRecommendations from "./PendingRecommendations";
import ReceivedRecommendations from "./ReceivedRecommendations";
import leftArrow from "../../../assets/images/survey/previous-arrow.png";
import rightArrow from "../../../assets/images/survey/next-arrow.png";
import { ButtonPrimary } from "../../../components/Buttons/Buttons";

const RecommendationsForYou = () => {
  const [active, setActive] = useState("1");
  const navigate = useNavigate();
  const toggle = (tab) => {
    if (active !== tab) {
      setActive(tab);
    }
  };

  const { pendingRecommendation, receivedRecommendation, loading } =
    useSelector((state) => state?.recommendation);

  return (
    <div>
      {loading && <Loader />}
      <div>
        <div className="pt-5 pb-3 px-3 d-flex justify-content-between flex-wrap">
          <h4 className="header-1">
            Recommendations received by your Connections
          </h4>

          {(receivedRecommendation?.length !== 0 ||
            pendingRecommendation?.length !== 0) && (
            <ButtonComponent
              className="ask-rec"
              name="ASK FOR RECOMMENDATION"
              onClick={() =>
                navigate("/recommendations/your/ask-recommendations")
              }
            />
          )}
        </div>
        {(receivedRecommendation?.length !== 0 ||
          pendingRecommendation?.length !== 0) && (
          <div className="mx-3">
            <Nav className="mb-0 cursor-pointer rec-nav">
              <NavItem>
                <NavLink
                  active={active === "1"}
                  onClick={() => {
                    toggle("1");
                  }}
                  className={`py-3 ${
                    active === "1"
                      ? "text-primary rec-nav-active"
                      : "text-secondary"
                  }`}
                >
                  <span className="ms-2">Recommendations Received</span>
                  <span className="bg-primary bg-opacity-10 rounded-5 px-2 py-1 fs-12 ms-1">
                    {receivedRecommendation?.length || 0}
                  </span>
                </NavLink>
              </NavItem>

              <NavItem className="ms-3">
                <NavLink
                  active={active === "2"}
                  onClick={() => {
                    toggle("2");
                  }}
                  className={`py-3 ${
                    active === "2"
                      ? "text-primary rec-nav-active"
                      : "text-secondary"
                  }`}
                >
                  <span className="ms-2">Recommendations Pending</span>
                  <span className="bg-primary bg-opacity-10 rounded-5 px-2 py-1 fs-12 ms-1">
                    {pendingRecommendation?.length || 0}
                  </span>
                </NavLink>
              </NavItem>
            </Nav>
            <div className="low-hr" />
          </div>
        )}

        <div className="requested-surveys-navigate-container past-projects-navigate-container rec-past-projects-navigate-container">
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
              title={`Recommendations Received (${
                receivedRecommendation?.length || 0
              })`}
            />
          ) : (
            <ButtonPrimary
              rounded
              backgroundColor="blue-blue"
              title={`Recommendations Pending (${
                pendingRecommendation?.length || 0
              })`}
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

        {active === "1" ? (
          <ReceivedRecommendations />
        ) : (
          <PendingRecommendations />
        )}

        {receivedRecommendation?.length === 0 &&
          pendingRecommendation?.length === 0 && (
            <>
              <div
                style={{ marginTop: "80px" }}
                className="d-flex flex-column justify-content-center align-items-center"
              >
                <img alt="" src={NoRecommendations} height={230} />
                <h6 className="my-4 no-rec-text">
                  You do not have any Recommendation
                </h6>

                <ButtonComponent
                  className="ask-rec"
                  name="ASK FOR RECOMMENDATION"
                  onClick={() =>
                    navigate("/recommendations/your/ask-recommendations")
                  }
                />
              </div>
              <div className="rec-bottom">
                <div className="fixed-bottom">
                  <div className="d-flex justify-content-end pb-2 pe-4">
                    <div className="rounded-2 shadow-sm bg-white d-flex">
                      <div className="px-2 py-4">
                        <span className="ms-2">Give or receive </span>
                        <span className="rec-count">10</span> Recommendation &
                        earn{" "}
                        <img
                          className="my-auto"
                          src={Dollar}
                          height={15}
                          alt=""
                        />{" "}
                        <span className="coin-count">200</span>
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

export default RecommendationsForYou;
