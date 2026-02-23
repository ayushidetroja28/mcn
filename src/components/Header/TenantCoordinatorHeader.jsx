// import { useEffect, useState, useContext } from "react";
import React, { useEffect } from "react";
import { NavDropdown } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Upload } from "../../assets";
import dropdown from "../../assets/images/icons/dropdown.png";
import { updateUserActivationTimeAPI } from "../../services/slices/authSlice";
import { getTenantCoProfileAPI } from "../../services/slices/tenantSlice";
import { firstCap } from "../../utils/utils";
import "./Header.styles.scss";
import { toast } from "react-toastify";

const TenantCoordinatorHeader = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { getTenantCoProfileData } = useSelector((state) => state.tenant);

  useEffect(() => {
    dispatch(getTenantCoProfileAPI());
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
                <div className="me-5 my-auto d-flex justify-content-between">
                  <span className="text-white fs-14 cursor-pointer" onClick={() => getTenantCoProfileData?.first_name ? navigate("/professional/activity") : toast.info("First complete personal info!")}>Activity</span>
                </div>

                <div className="vl"></div>

                <NavDropdown
                  title={
                    <>
                      <img
                        alt=""
                        className="rounded-5 me-2"
                        src={
                          getTenantCoProfileData?.profile_photo ||
                          Upload
                        }
                        height="30"
                        width="30"
                      />
                      {/* <div className="header-avatar"><img src={avatar1}  /> </div> &nbsp; */}
                      <span>
                        {firstCap(getTenantCoProfileData?.first_name) ||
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
                    onClick={() => navigate(`/professional/personalInfo`)}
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

export default TenantCoordinatorHeader;
