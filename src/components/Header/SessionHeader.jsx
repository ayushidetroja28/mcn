// import { useEffect, useState, useContext } from "react";
import React, { useEffect } from "react";
import { NavDropdown } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Upload } from "../../assets";
import calender from "../../assets/images/icons/calender.png";
import coin from "../../assets/images/icons/coin.png";
import dropdown from "../../assets/images/icons/dropdown.png";
import { getProfessionalProfileAPI } from "../../services/slices/professionalSlice";
import { getTokenTransactionsApi } from "../../services/slices/tokenSlice";
import { firstCap } from "../../utils/utils";
import "./Header.styles.scss";
import NotificationList from "./NotificationList";
import { updateUserActivationTimeAPI } from "../../services/slices/authSlice";

const SessionHeader = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { professionalData } = useSelector((state) => state.professional);
  const { getTokenTransactionsData } = useSelector((state) => state.token)

  const userType = localStorage.getItem("user_type");

  useEffect(() => {
    dispatch(getProfessionalProfileAPI());
    dispatch(getTokenTransactionsApi())
  }, []);

  const handleLogout = () => {
    setTimeout(() => {
      dispatch(updateUserActivationTimeAPI({ "activity": "sign_out" })).then(() => {
      })
      localStorage.clear();
      localStorage.setItem("token", "");
      navigate("/");
    });
  };
  return (
    <>
      <div className="header-div">
        <div className="header d-flex flex-wrap align-items-center">
          <div className="header-left">
            <Link className="logo">
              <span className="text-white heading">
                my<span className="text-warning">CareerNext</span>
              </span>
            </Link>
          </div>
          <div className="header-right">
            <div className="d-flex flex-wrap align-items-center">
              <ul className="nav col-12 col-lg-auto ms-lg-auto header-ul">
                {userType === 'interviewer' && <> <div className="me-5 my-auto d-flex justify-content-between">
                  <span className="text-white fs-14 cursor-pointer" onClick={() => navigate("/pro/interview/cep")}>CEP</span>
                </div>
                  <div className="vl me-5"></div></>}

                <div className="me-5 my-auto d-flex justify-content-between">
                  {userType === 'interviewer' ? <span className="text-white fs-14 cursor-pointer" onClick={() => navigate("/pro/interview/pending")}>Interview</span> : userType === 'mentor' ? <span className="text-white fs-14 cursor-pointer" onClick={() => navigate("/pro/mentor/pending")}>Mentor Sessions</span> : userType === 'coach' ? <span className="text-white fs-14 cursor-pointer" onClick={() => navigate("/pro/coach/pending")}>Coach Sessions</span> : userType === 'recruiter' ? <span className="text-white fs-14 cursor-pointer" onClick={() => navigate("/create_job")}>Jobs</span> : ""}
                </div>
                <div className="vl"></div>

                <div className="mx-4 d-flex justify-content-between cursor-pointer" onClick={() => navigate("/token")}>
                  <img className="my-auto me-1" src={coin} height={20} alt="" />
                  <div className="d-flex my-auto flex-column">
                    <span className="text-white fs-10 fw-semibold">{getTokenTransactionsData?.tokens_remaining || 0}</span>
                    <span className="text-white fs-8">Tokens</span>
                  </div>
                </div>
                <div className="vl"></div>
                <img
                  className="my-auto mx-4"
                  src={calender}
                  height={22}
                  alt=""
                />
                <div className="vl"></div>
                <NotificationList />

                <div className="vl"></div>

                {/* <li className="px-4 prof-border mt-2">
                  <div className="dropdown text-end me-1 mt-1">
                    
                    <a
                      href="#"
                      className="d-block link-dark text-decoration-none dropdown-toggle"
                      id="dropdownUser"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <FaRegUser />
                      <span>Sangeetha </span>
                      
                      
                    </a>

                  </div>
                </li> */}

                <NavDropdown
                  title={
                    <>
                      <img
                        alt=""
                        className="rounded-5 me-2"
                        src={
                          professionalData?.profile_photo ||
                          Upload
                        }
                        height="30"
                        width="30"
                      />
                      {/* <div className="header-avatar"><img src={avatar1}  /> </div> &nbsp; */}
                      <span>
                        {firstCap(professionalData?.first_name) ||
                          ""}
                      </span>
                      <img
                        className="my-auto ms-2"
                        src={dropdown}
                        height={6}
                        alt=""
                      />
                    </>
                  }
                  id="basic-nav-dropdown"
                >
                  <NavDropdown.Item
                    onClick={() => navigate("/professional/personalInfo")}
                    href="#"
                    style={{ color: "#000" }}
                  >
                    Profile
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    onClick={handleLogout}
                    href="#"
                    style={{ color: "#000" }}
                  >
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SessionHeader;
