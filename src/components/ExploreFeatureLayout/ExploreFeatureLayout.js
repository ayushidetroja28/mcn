import React, { useState } from "react";
import Header from "../Header";
import "./ExploreFeatureLayout.css";

import ExploreSearchFeature from "../Sidebar/ExploreSearchFeature";
import { Outlet } from "react-router-dom";
import { Col, Container, Offcanvas, OffcanvasBody, OffcanvasHeader, Row } from "reactstrap";
import arrowRight from "../../assets/images/survey/right-arrow-blue.png"

const ExploreFeatureLayout = ({ setSearch, search, callSearchAPI }) => {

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
              <ExploreSearchFeature setShow={setShow} setSearch={setSearch} search={search} callSearchAPI={callSearchAPI} />
            </OffcanvasBody>
          </Offcanvas>
        </div>
        <div className="main-side-bar">
          <ExploreSearchFeature setSearch={setSearch} search={search} callSearchAPI={callSearchAPI} />
        </div>
        <div className="app-main">
          <Container fluid>
            <Row>
              <Col xs={12}>
                <div className="app-left-feedback" style={{ marginBottom: "4rem", marginTop: '1rem' }}><Outlet /></div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>

      {/* <Footer /> */}
    </div>
  );
};

export default ExploreFeatureLayout;
