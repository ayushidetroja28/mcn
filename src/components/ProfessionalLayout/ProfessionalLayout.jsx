import React from "react";
import SessionHeader from "../Header/SessionHeader";
import Card from "react-bootstrap/Card";
import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";
import { Upload } from "../../assets";
import ProfessionalSidebar from "../Sidebar/ProfessionalSidebar";
import "./ProfessionalLayout.scss";
import { Col, Container, Offcanvas, OffcanvasBody, OffcanvasHeader, Row } from "reactstrap";
import arrowRight from "../../assets/images/survey/right-arrow-blue.png"
import { useState } from "react";

const ProfessionalLayout = ({ children }) => {

  const [show, setShow] = useState(false);

  const changeData = () => {
    document.getElementById("sidebarMenu").style.width = "250px";
    document.getElementById("sidebarMenu").style.marginLeft = "0px";
    document.getElementById("sidebarMenu").style.zIndex = "2";
    setShow(true);
  }
  const { professionalData } = useSelector((state) => state.professional);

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
              <ProfessionalSidebar setShow={setShow} />
            </OffcanvasBody>
          </Offcanvas>
        </div>
        <div className="main-side-bar">
          <ProfessionalSidebar />
        </div>
        <div className="app-main">
          <Container fluid>
            <Row>
              <Col xs={12} lg={9}>
                <div className="app-left"><Outlet /></div>
              </Col>

              <Col xs={12} lg={3} className="ps-0">
                <div className="app-right">
                  <Card className="profile-user-div">
                    <div className="user-avatar">
                      <Card.Img variant="top" src={professionalData?.profile_photo || Upload} className="avatar" />
                    </div>
                    <Card.Body>
                      <Card.Title>{(professionalData?.first_name || "") + " " + (professionalData?.last_name || "")}</Card.Title>
                      <Card.Text>{professionalData?.designation || ""}</Card.Text>
                    </Card.Body>
                  </Card>


                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
};

export default ProfessionalLayout;
