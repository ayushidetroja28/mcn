import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { Loader } from "../../../components";
import { basicInfoValues } from "../../../constants/InitialValues";
import { navPaths } from "../../../constants/paths";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";
import { getTokenTransactionsApi } from "../../../services/slices/tokenSlice";
import PersonalInfoAdd from "./PersonalInfoAdd";
import PersonalInfoView from "./PersonalInfoView";

const PersonalInfo = ({ resume }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [values, setValues] = useState(basicInfoValues);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const pathName = location?.pathname;

  const { response } = useSelector((state) => state?.personalInfo?.data);
  const personalDetails = response?.personal_details;

  const loadValues = () => {
    localStorage.setItem("old_domain", personalDetails?.domain || "")
    const data = { ...values };
    data.title = personalDetails?.title;
    data.gender = personalDetails?.sex;
    data.firstName = personalDetails?.first_name;
    data.lastName = personalDetails?.last_name;
    data.profilePic = personalDetails?.profile_photo || "";
    data.email = personalDetails?.email;
    data.phoneNumber = personalDetails?.phone;
    data.zipCode = personalDetails?.address?.zip_code;
    data.city = personalDetails?.address?.city;
    data.country = personalDetails?.address?.country;
    setValues(data);
  };

  useEffect(() => {
    setIsLoading(true);
    dispatch(getTokenTransactionsApi())
    dispatch(postPersonalInfo()).then((res) => {
      setIsLoading(false);
      res?.payload?.response === null && navigate(navPaths.PERSONAL_INFO_ADD);
      let data = res?.payload?.response?.personal_details;
      if (res?.payload?.response?.personal_details) {
        if (!data?.first_name) {
          navigate(navPaths.PERSONAL_INFO_EDIT);
        }
      }
    });
  }, []);

  useEffect(() => {
    loadValues();
  }, [personalDetails]);

  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 500);
  }, [])

  return (
    <>
      {isLoading && <Loader />}

      {pathName === "/profileview/personalInfo" && response !== null && (
        <PersonalInfoView data={personalDetails} />
      )}
      {response === null && (
        <PersonalInfoAdd
          personalDetails={personalDetails}
          values={values}
        />
      )}
      {pathName === "/profileview/personalInfo/edit" && (
        <PersonalInfoAdd
          personalDetails={personalDetails}
          values={values}
        />
      )}
      {pathName === "/resume_builder/profileview/personalInfo/edit" && (
        <PersonalInfoAdd
          resume={resume}
          values={values}
        />
      )}


    </>
  );
};

export default PersonalInfo;
