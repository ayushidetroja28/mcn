import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Col, Container, Offcanvas, OffcanvasBody, OffcanvasHeader, Row } from "reactstrap";
import arrowRight from "../../assets/images/survey/right-arrow-blue.png";
import TenantCoordinatorHeader from "../Header/TenantCoordinatorHeader";
import TenantCoordinatorSidebar from "../Sidebar/TenantCoordinatorSidebar";
import "./TenantCoordinatorLayout.scss";

const TenantCoordinatorLayout = ({ children }) => {

  const [show, setShow] = useState(false);

  const changeData = () => {
    document.getElementById("sidebarMenu").style.width = "250px";
    document.getElementById("sidebarMenu").style.marginLeft = "0px";
    document.getElementById("sidebarMenu").style.zIndex = "2";
    setShow(true);
  }

  return (
    <div className="profile-layout">
      <TenantCoordinatorHeader />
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
              <TenantCoordinatorSidebar setShow={setShow} />
            </OffcanvasBody>
          </Offcanvas>
        </div>
        <div className="main-side-bar">
          <TenantCoordinatorSidebar />
        </div>
        <div className="app-main">
          <Container fluid>
            <Row>
              <Col xs={12} lg={12}>
                <div className=""><Outlet /></div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
};

export default TenantCoordinatorLayout;
