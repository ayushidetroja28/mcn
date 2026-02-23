import React from "react";
import { Row } from "react-bootstrap";
import Col from "react-bootstrap/esm/Col";
import Container from "react-bootstrap/esm/Container";

import Header from "../Header";



import { Outlet } from "react-router-dom";
import "./ResumeBuilderLayout.css";

const ResumeBuilderLayout = () => {



  return (
    <div className="profile-layout">
      <Header />
      <div className="main-div">

        <div className="">
          <Container fluid>
            <Row>
              <Col xs={12} lg={12}>
                <div className="app-left">
                  <Outlet />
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

export default ResumeBuilderLayout;
