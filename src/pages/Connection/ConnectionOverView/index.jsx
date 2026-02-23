import React from "react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ButtonComponent, Loader } from "../../../components";
import { NoFeedback } from "../../../assets";
import ReceivedConnection from "./ReceivedConnection";
import PendingConnection from "./PendingConnection";
import { Nav, NavItem, NavLink } from "reactstrap";
import leftArrow from "../../../assets/images/survey/previous-arrow.png";
import rightArrow from "../../../assets/images/survey/next-arrow.png";
import { ButtonPrimary } from "../../../components/Buttons/Buttons";

const ConnectionOverView = () => {
  const [active, setActive] = useState("1");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toggle = (tab) => {
    if (active !== tab) {
      setActive(tab);
    }
  };

  const { pendingConnection, receivedConnection, loading } = useSelector(
    (state) => state?.connection
  );

  return (
    <div>
      {loading && <Loader />}
      <div>
        <div className="pt-5 pb-3 px-3 d-flex justify-content-between">
          <h4 className="header-1">Connections</h4>

          {(receivedConnection?.length !== 0 ||
            pendingConnection?.length !== 0) && (
            <ButtonComponent
              className="ask-feedback"
              name="ADD CONNECTION"
              onClick={() => navigate("/connection/overview/add")}
            />
          )}
        </div>
        {(receivedConnection?.length !== 0 ||
          pendingConnection?.length !== 0) && (
          <div className="mx-3">
            <Nav className="mb-0 cursor-pointer feedback-nav">
              <NavItem>
                <NavLink
                  active={active === "1"}
                  onClick={() => {
                    toggle("1");
                  }}
                  className={`py-3 ${
                    active === "1"
                      ? "text-primary feedback-nav-active"
                      : "text-secondary"
                  }`}
                >
                  <span className="ms-2">My Connection</span>
                  <span className="bg-primary bg-opacity-10 rounded-5 px-2 py-1 fs-12 ms-1">
                    {receivedConnection?.length || 0}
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
                      ? "text-primary feedback-nav-active"
                      : "text-secondary"
                  }`}
                >
                  <span className="ms-2">Pending Connection</span>
                  <span className="bg-primary bg-opacity-10 rounded-5 px-2 py-1 fs-12 ms-1">
                    {pendingConnection?.length || 0}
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
              title={`My Connection (${receivedConnection?.length || 0})`}
            />
          ) : (
            <ButtonPrimary
              rounded
              backgroundColor="blue-blue"
              title={`Pending Connection (${pendingConnection?.length || 0})`}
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

        {active === "1" ? <ReceivedConnection /> : <PendingConnection />}

        {receivedConnection?.length === 0 &&
          pendingConnection?.length === 0 && (
            <>
              <div
                style={{ marginTop: "80px" }}
                className="d-flex flex-column justify-content-center align-items-center"
              >
                <img alt="" src={NoFeedback} height={230} />
                <h6 className="my-4 no-feedback-text">
                  You do not have any Connection
                </h6>

                <ButtonComponent
                  className="ask-feedback"
                  name="ADD CONNECTION"
                  onClick={() => navigate("/connection/overview/add")}
                />
              </div>
            </>
          )}
      </div>
    </div>
  );
};

export default ConnectionOverView;
