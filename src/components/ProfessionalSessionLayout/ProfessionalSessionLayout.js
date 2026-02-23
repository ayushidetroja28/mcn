import React from "react";
import { Outlet } from "react-router";
import SessionHeader from "../Header/SessionHeader";
import SidebarProSession from "../Sidebar/SidebarProSession";
import "./ProfessionalSessionLayout.css";
import { Col, Container, Offcanvas, OffcanvasBody, OffcanvasHeader, Row } from "reactstrap";
import arrowRight from "../../assets/images/survey/right-arrow-blue.png"
import { useState } from "react";

const ProfessionalSessionLayout = (props) => {
  const [show, setShow] = useState(false);

  const changeData = () => {
    document.getElementById("sidebarMenu").style.width = "250px";
    document.getElementById("sidebarMenu").style.marginLeft = "0px";
    document.getElementById("sidebarMenu").style.zIndex = "2";
    setShow(true);
  }

  return (
    <div className="profile-layout">
      <SessionHeader />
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
              <SidebarProSession data={props?.data} setShow={setShow} />
            </OffcanvasBody>
          </Offcanvas>
        </div>
        <div className="main-side-bar">
          <SidebarProSession data={props?.data} />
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

export default ProfessionalSessionLayout;
