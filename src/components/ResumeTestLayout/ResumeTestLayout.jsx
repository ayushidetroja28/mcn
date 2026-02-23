import React from "react";
import { Row } from "react-bootstrap";
import Col from "react-bootstrap/esm/Col";
import Container from "react-bootstrap/esm/Container";

import { Outlet, useLocation } from "react-router-dom";
import "./ResumeTestLayout.css";
import Header from "../Header";


const ResumeTestLayout = ({ children }) => {

  const location = useLocation();

  return (
    <div className="profile-layout">
      {location.pathname !== "/resume_interview" && <Header />}
      {localStorage.getItem("guest_user") === 'false' && <Header />}
      <div className="">
        <Container fluid>
          <Row>
            <Col xs={12}>
              <div className="app-left"><Outlet /></div>
            </Col>
          </Row>
        </Container>
      </div>
      {/* <Footer /> */}
    </div>
  );
};

export default ResumeTestLayout;
