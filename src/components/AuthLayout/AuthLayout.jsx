import React from "react";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import Image from "react-bootstrap/Image";
import Row from "react-bootstrap/Row";
import { useLocation, useNavigate } from "react-router-dom";
import { navPaths } from "../../constants/paths";
import ButtonComponent from "../Button";
import "./AuthLayout.styles.scss";
import { NavDropdown } from 'react-bootstrap';

const AuthLayout = ({ img, topText, buttonText, children, url }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const pathName = location?.pathname;

  const handleClick = () => {
    navigate(url);
  };
  return (
    <Container fluid>
      <Row>
        <Col className="pad-0 image-div col-12 col-lg-6">
          <div className="logWrapper">
            <span className="myCareerNext">
              <span className="my-text">my</span>
              <span className="career-text">CareerNext</span>
            </span>
          </div>

          <Image src={img} className="main-image img-fluid" />

          <div className="img-text">
            <span className="img-text-black">Take the</span> next step
            <span className="img-text-black"> towards your</span> personal and
            professional goals
            <span className="img-text-black"> with myCareerNext.</span>
          </div>

          {(pathName === navPaths.SIGN_UP ||
            pathName === navPaths.EMAIL_VERIFICATION ||
            pathName === navPaths.CHANGE_MAIL ||
            pathName === navPaths.ADD_NUMBER ||
            pathName === navPaths.VERIFY_PHONE) && (
              <div className="signup-steps">
                <div className="levels-auth">
                  <div
                    className={`auth-level ${pathName === navPaths.SIGN_UP ? "active" : ""
                      }`}
                  >
                    1 <span>Personal Info</span>
                  </div>

                  <div
                    className={`auth-level ${(pathName === navPaths.EMAIL_VERIFICATION || pathName === navPaths.CHANGE_MAIL) ? "active" : ""
                      }`}
                  >
                    2 <span>Account activation</span>
                  </div>

                  <div
                    className={`auth-level ${pathName === navPaths.ADD_NUMBER ? "active" : ""
                      }`}
                  >
                    3 <span>Phone Number</span>
                  </div>

                  <div
                    className={`auth-level ${pathName === navPaths.VERIFY_PHONE ? "active" : ""
                      }`}
                  >
                    4 <span>Verify Phone Number</span>
                  </div>
                </div>
              </div>
            )}
        </Col>

        <Col className="content-div col-12 col-lg-6 auth-header">
          <div className="d-flex align-items-center justify-content-center">
            <div className="div-width">
              <div className="top-div d-flex justify-content-end align-items-center">
                {topText}
                {buttonText === "SIGN UP" ? <>
                  <NavDropdown
                    title={
                      <>
                        <div className="my-auto">
                          <button className="joinbtn">SIGNUP</button>
                        </div>
                      </>
                    }
                    style={{ width: "100px" }}
                    id="basic-nav-dropdown"
                  >
                    <NavDropdown.Item
                      onClick={() => { localStorage.setItem("user_type", "candidate"); navigate("/signup/candidate") }}
                      href="#"
                      style={{ color: "#000" }}
                    >
                      Candidate
                    </NavDropdown.Item>
                    <NavDropdown.Item
                      onClick={() => { localStorage.setItem("user_type", "coach"); navigate("/signup/coach") }}
                      href="#"
                      style={{ color: "#000" }}
                    >
                      Coach
                    </NavDropdown.Item>
                    <NavDropdown.Item
                      onClick={() => { localStorage.setItem("user_type", "mentor"); navigate("/signup/mentor") }}
                      href="#"
                      style={{ color: "#000" }}
                    >
                      Mentor
                    </NavDropdown.Item>
                    <NavDropdown.Item
                      onClick={() => { localStorage.setItem("user_type", "interviewer"); navigate("/signup/interviewer") }}
                      href="#"
                      style={{ color: "#000" }}
                    >
                      Interviewer
                    </NavDropdown.Item>
                    <NavDropdown.Item
                      onClick={() => { localStorage.setItem("user_type", "recruiter"); navigate("/signup/recruiter") }}
                      href="#"
                      style={{ color: "#000" }}
                    >
                      Recruiter
                    </NavDropdown.Item>
                  </NavDropdown>
                </> : <ButtonComponent
                  name={buttonText}
                  size="sm"
                  variant="outline-primary"
                  onClick={handleClick}
                />}
              </div>

              {children}
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default AuthLayout;
