import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { Loader } from "../../../components";
import { professionalInfoValues } from "../../../constants/InitialValues";
import { navPaths } from "../../../constants/paths";
import PersonalInfoAdd from "./PersonalInfoAdd";
import PersonalInfoView from "./PersonalInfoView";

const PersonalInfo = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [values, setValues] = useState(professionalInfoValues);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const pathName = location?.pathname;

  const { professionalData } = useSelector((state) => state.professional);

  const personalDetails = professionalData;

  const loadValues = () => {
    const data = { ...values };
    data.title = personalDetails?.title;
    data.gender = personalDetails?.sex;
    data.firstName = personalDetails?.first_name;
    data.lastName = personalDetails?.last_name;
    data.profilePic = personalDetails?.profile_photo || "";
    data.email = personalDetails?.email;
    data.phoneNumber = personalDetails?.mobile;
    data.experience = personalDetails?.total_experience || "";
    data.tokens_required = personalDetails?.tokens_required || "";
    setValues(data);
  };

  console.log("----------", personalDetails?.first_name);

  useEffect(() => {
    if (personalDetails) {
      if (personalDetails?.first_name === "") {
        navigate(navPaths.PROFESSIONAL_PERSONAL_INFO_EDIT);
      }
    }
  }, [personalDetails]);

  useEffect(() => {
    loadValues();
  }, [personalDetails]);

  return (
    <>
      {isLoading && <Loader />}

      {pathName === navPaths.PROFESSIONAL_PERSONAL_INFO_MAIN && professionalData !== null && (
        <PersonalInfoView data={personalDetails} />
      )}
      {professionalData === null && (
        <PersonalInfoAdd
          values={values}
        />
      )}
      {pathName === navPaths.PROFESSIONAL_PERSONAL_INFO_EDIT && (
        <PersonalInfoAdd
          values={values}
        />
      )}
    </>
  );
};

export default PersonalInfo;
