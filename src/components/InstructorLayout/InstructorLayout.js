import React from "react";
import Header from "../Header";
import "./InstructorLayout.css";
import SidebarInterview from "../Sidebar/SidebarInterview";
import { Outlet } from "react-router";
import { Col, Container, Offcanvas, OffcanvasBody, OffcanvasHeader, Row } from "reactstrap";
import arrowRight from "../../assets/images/survey/right-arrow-blue.png"
import { useState } from "react";

const InstructorLayout = (props) => {
  const [show, setShow] = useState(false);

  const changeData = () => {
    document.getElementById("sidebarMenu").style.width = "250px";
    document.getElementById("sidebarMenu").style.marginLeft = "0px";
    document.getElementById("sidebarMenu").style.zIndex = "2";
    setShow(true);
  }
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
              <SidebarInterview data={props.data} setShow={setShow} />
            </OffcanvasBody>
          </Offcanvas>
        </div>
        <div className="main-side-bar">
          <SidebarInterview data={props.data} />
        </div>
        <div className="app-main">
          <Container fluid>
            <Row>
              <Col xs={12}>
                <div className="app-left"><Outlet /></div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>

    </div>
  );
};

export default InstructorLayout;
