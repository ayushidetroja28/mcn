import { useEffect, useState } from "react";
import { Row } from "react-bootstrap";
import Col from "react-bootstrap/esm/Col";
import Container from "react-bootstrap/esm/Container";

import Header from "../Header";

import Card from "react-bootstrap/Card";
import Sidebar from "../Sidebar";

import { Offcanvas, OffcanvasBody, OffcanvasHeader } from "reactstrap";
import arrowRight from "../../assets/images/survey/right-arrow-blue.png";

import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation } from "react-router-dom";
import {
  BADGE1,
  BADGE2,
  BADGE3,
  BADGE4,
  BADGE5,
  BADGE6,
  BADGE7,
  Upload,
} from "../../assets";
import { getCandidateRankCardAPI } from "../../services/slices/authSlice";
import { getLedgerAPI } from "../../services/slices/gamificationSlice";
import ChatWindow from "../ChatWindow";
import ResumeSidebar from "../Sidebar/ResumeSidebar";
import "./ProfileLayout.css";

const ProfileLayout = ({ children, resume }) => {
  const { candidateProfileData, candidateRankCardData } = useSelector(
    (state) => state.auth
  );

  const dispatch = useDispatch();
  const location = useLocation();
  useEffect(() => {
    dispatch(getCandidateRankCardAPI());
  }, []);

  const [show, setShow] = useState(false);
  const changeData = () => {
    document.getElementById("sidebarMenu").style.width = "250px";
    document.getElementById("sidebarMenu").style.marginLeft = "0px";
    document.getElementById("sidebarMenu").style.zIndex = "2";
    setShow(true);
  };

  useEffect(() => {
    dispatch(getLedgerAPI());
  }, []);

  const { getLedgerData } = useSelector((state) => state.gamification);

  const icon = (index) => {
    return index === 0
      ? BADGE1
      : index === 1
        ? BADGE2
        : index === 2
          ? BADGE3
          : index === 3
            ? BADGE4
            : index === 4
              ? BADGE5
              : index === 5
                ? BADGE6
                : BADGE7;
  };

  const totalCount = (data) => {
    let count = 0;
    data?.map((item) => (count = count + item?.count));
    return count;
  };

  return (
    <div className="profile-layout">
      <Header />
      <div className="main-div">
        <div>
          <a
            className="nav-open-icon"
            role="button"
            onClick={() => changeData()}
          >
            <img width={24} src={arrowRight} alt="menu" />
          </a>
          <Offcanvas isOpen={show} className="canvas-width">
            <OffcanvasHeader>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
                onClick={() => setShow(false)}
              ></button>
            </OffcanvasHeader>
            <OffcanvasBody>
              {resume ? (
                <ResumeSidebar data={candidateProfileData} setShow={setShow} />
              ) : (
                <Sidebar data={candidateProfileData} setShow={setShow} />
              )}
            </OffcanvasBody>
          </Offcanvas>
        </div>
        <div className="main-side-bar">
          {resume ? (
            <ResumeSidebar data={candidateProfileData} />
          ) : (
            <Sidebar data={candidateProfileData} />
          )}
        </div>
        <div className="app-main">
          <Container fluid>
            <Row>
              <Col xs={12} lg={location.pathname.includes("personalInfo") ? 12 : 9}>
                <div className="app-left">
                  <Outlet />
                </div>
              </Col>

              <Col xs={12} lg={3} className="ps-0">
                {!location.pathname.includes("personalInfo") && <div className="app-right">
                  <Card className="profile-user-div">
                    <div className="user-avatar">
                      <Card.Img
                        id="right_sidebar_profile_photo"
                        variant="top"
                        src={candidateProfileData?.profile_photo || Upload}
                        className="avatar"
                      />
                    </div>
                    <Card.Body>
                      <Card.Title id="right_sidebar_name">
                        {(candidateProfileData?.first_name || "") +
                          " " +
                          (candidateProfileData?.last_name || "")}
                      </Card.Title>
                      <Card.Text id="right_sidebar_current_designation">
                        {candidateProfileData?.current_designation || ""}
                      </Card.Text>
                    </Card.Body>
                  </Card>

                  <div className="stats-card mt-3">
                    <div className="d-flex justify-content-between">
                      <div>
                        <div style={{ fontSize: "1.5rem", fontWeight: "bold" }} className="text-center">155</div>
                        <div style={{ fontSize: "0.8rem" }}>PROFILE SCORE</div>
                      </div>
                      <div>
                        <div style={{ fontSize: "1.5rem", fontWeight: "bold" }} className="text-center">2</div>
                        <div style={{ fontSize: "0.8rem" }}>LEVEL</div>
                      </div>
                    </div>
                  </div>
                </div>}
              </Col>
            </Row>
          </Container>
        </div>
      </div>
      {/* <div className="chat_now_btn">
        <ChatWindow id="mcn_chat_bot" />
      </div> */}

      {/* <Footer /> */}
    </div>
  );
};

export default ProfileLayout;
