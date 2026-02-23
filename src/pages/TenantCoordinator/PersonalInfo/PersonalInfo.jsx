import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { Loader } from "../../../components";
import { tenantCoProfileInfoValues } from "../../../constants/InitialValues";
import { navPaths } from "../../../constants/paths";
import { getTenantCoProfileAPI } from "../../../services/slices/tenantSlice";
import PersonalInfoAdd from "./PersonalInfoAdd";
import PersonalInfoView from "./PersonalInfoView";

const PersonalInfo = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [values, setValues] = useState(tenantCoProfileInfoValues);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const pathName = location?.pathname;

  useEffect(() => {
    dispatch(getTenantCoProfileAPI()).then((res) => {
      console.log("-----res------", res);
      setIsLoading(false);
      if (res?.data?.response?.first_name === "") {
        navigate(navPaths.PROFESSIONAL_PERSONAL_INFO_EDIT);
      } else {
        navigate(navPaths.PROFESSIONAL_PERSONAL_INFO_MAIN);
      }
    })
  }, []);

  const { getTenantCoProfileData } = useSelector((state) => state.tenant);

  const personalDetails = getTenantCoProfileData;

  const loadValues = () => {
    const data = { ...values };
    data.title = personalDetails?.title;
    data.gender = personalDetails?.sex;
    data.first_name = personalDetails?.first_name;
    data.last_name = personalDetails?.last_name;
    data.email = personalDetails?.email;
    data.mobile = personalDetails?.mobile;
    data.role = personalDetails?.role || "BDA";
    data.tenant_id = localStorage.getItem("tenant_id") || personalDetails?.tenant_id || "MCNXT";
    setValues(data);
  };

  useEffect(() => {
    loadValues();
  }, [personalDetails]);

  return (
    <div className="app-left">
      {isLoading && <Loader />}

      {pathName === navPaths.PROFESSIONAL_PERSONAL_INFO_MAIN && getTenantCoProfileData !== null && (
        <PersonalInfoView data={personalDetails} />
      )}
      {getTenantCoProfileData === null && (
        <PersonalInfoAdd
          values={values}
        />
      )}
      {pathName === navPaths.PROFESSIONAL_PERSONAL_INFO_EDIT && (
        <PersonalInfoAdd
          values={values}
        />
      )}
    </div>
  );
};

export default PersonalInfo;
