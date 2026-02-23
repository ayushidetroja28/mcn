import { NavDropdown } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Upload } from "../../assets";
import dropdown from "../../assets/images/icons/dropdown.png";
import { getCandidateProfileAPI, updateUserActivationTimeAPI } from "../../services/slices/authSlice";
import { firstCap } from "../../utils/utils";
import Loader from "../Loader";
import "./Header.styles.scss";
import { useEffect } from "react";

const MeetingHeader = ({ name, isHost }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { candidateProfileData } = useSelector((state) => state.auth);

  const handleLogout = () => {
    setTimeout(() => {
      navigate("/");
      localStorage.clear();
      localStorage.clear();
      localStorage.setItem("token", "");
    });
  };

  useEffect(() => {
    if (localStorage.getItem("user_id")) {
      // dispatch(getCandidateProfileAPI({ candidate_ids: [Number(localStorage.getItem("user_id"))] }));
    }
  }, []);


  return (
    <>
      <div className="header-div">
        <div className="header d-flex flex-wrap align-items-center">
          <div className="header-left d-flex">
            {/* <div className="header-open-icon">
              <img
                className="my-auto ms-2 cursor-pointer"
                src={Menu}
                height={28}
                onClick={() => setShow(true)}
              />
            </div> */}
            <div className="logo cursor-pointer" >
              <span className="text-white heading" id="header_mycareernext">
                my<span className="text-warning">CareerNext</span>
              </span>
            </div>

          </div>

          <div className="header-right">
            <div className="d-flex justify-content-end align-items-end">

              <div className="vl"></div>
              <NavDropdown
                title={
                  <>
                    <img
                      id="header_profile_photo"
                      alt=""
                      className="rounded-5 me-2"
                      src={candidateProfileData?.profile_photo || Upload}
                      height="30"
                      width="30"
                    />
                    <span id="header_first_name" className="header_first_name">
                      {firstCap(candidateProfileData?.first_name) || name || ""}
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

                {candidateProfileData && <>
                  <NavDropdown.Item
                    id="header_profile"
                    onClick={() => navigate("/profileview/personalInfo")}
                    href="#"
                    style={{ color: "#000" }}
                  >
                    Profile
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    id="header_logout"
                    onClick={handleLogout}
                    href="#"
                    style={{ color: "#000" }}
                  >
                    Logout
                  </NavDropdown.Item>
                </>}
              </NavDropdown>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MeetingHeader;
