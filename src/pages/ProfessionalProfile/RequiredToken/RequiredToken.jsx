import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { requiredTokenValues } from "../../../constants/InitialValues";
import { navPaths } from "../../../constants/paths";
import { addTimeSlotsAPI, getTimeSlotsAPI } from "../../../services/slices/professionalSlice";
import RequiredTokenEdit from "./RequiredTokenEdit";
import RequiredTokenView from "./RequiredTokenView";

const RequiredToken = () => {
  const [values, setValues] = useState(requiredTokenValues);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const pathName = location?.pathname;
  const { getTimeSlotsData, addTimeSlotsData } = useSelector((state) => state.professional);
  const timeSlotsData = getTimeSlotsData;

  const loadValues = () => {
    const data = { ...values };
    data.weekday = timeSlotsData?.weekday || {};
    data.weekend = timeSlotsData?.weekend || {};
    setValues(data || []);
  };

  useEffect(() => {
    dispatch(getTimeSlotsAPI());
  }, [addTimeSlotsData]);

  const handleSlotEdit = (values) => {
    const data = values;
    const payload = {
      required_token: data,
    };

    dispatch(addTimeSlotsAPI(payload)).then((res) => {
      if (res.data.statusCode === 200) {
        // setIsLoading(false);
        navigate(navPaths.PROFESSIONAL_TOKEN_MAIN);
        dispatch(getTimeSlotsAPI());
      } else {
        // setIsLoading(false);
      }
    })
  };

  useEffect(() => {
    loadValues();
  }, [timeSlotsData]);

  return (
    <>{(timeSlotsData === null || timeSlotsData === undefined) ? <>
      <RequiredTokenEdit values={values} handleSlotEdit={handleSlotEdit} />
    </> : <>
      {pathName === navPaths.PROFESSIONAL_TOKEN_MAIN && (
        <RequiredTokenView data={timeSlotsData} />
      )}
      {pathName === navPaths.PROFESSIONAL_TOKEN_EDIT && (
        <RequiredTokenEdit values={values} handleSlotEdit={handleSlotEdit} />
      )}
    </>}

    </>
  );
};

export default RequiredToken;
