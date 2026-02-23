import React, { useEffect } from "react";
import { Row } from "react-bootstrap";
import Col from "react-bootstrap/esm/Col";
import Container from "react-bootstrap/esm/Container";

import Header from "../Header";



import { useDispatch } from "react-redux";
import { Outlet } from "react-router-dom";
import { getCandidateRankCardAPI } from "../../services/slices/authSlice";
import "./TokenLayout.css";
import SessionHeader from "../Header/SessionHeader";


const TokenLayout = ({ children }) => {

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getCandidateRankCardAPI());
  }, [])

  return (
    <div className="profile-layout">
      {localStorage.getItem("user_type") === "candidate" ? <Header /> : <SessionHeader />}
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

export default TokenLayout;
