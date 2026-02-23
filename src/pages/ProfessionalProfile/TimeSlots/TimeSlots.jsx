import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { timSlotsValues } from "../../../constants/InitialValues";
import { navPaths } from "../../../constants/paths";
import { addTimeSlotsAPI, getTimeSlotsAPI } from "../../../services/slices/professionalSlice";
import TimeSlotsEdit from "./TimeSlotsEdit";
import TimeSlotsView from "./TimeSlotsView";

const TimeSlots = () => {
  const [values, setValues] = useState(timSlotsValues);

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
      time_slot: data,
    };

    dispatch(addTimeSlotsAPI(payload)).then((res) => {
      if (res.data.statusCode === 200) {
        // setIsLoading(false);
        navigate(navPaths.PROFESSIONAL_TIME_SLOT_MAIN);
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
      <TimeSlotsEdit values={values} handleSlotEdit={handleSlotEdit} />
    </> : <>
      {pathName === navPaths.PROFESSIONAL_TIME_SLOT_MAIN && (
        <TimeSlotsView data={timeSlotsData} />
      )}
      {pathName === navPaths.PROFESSIONAL_TIME_SLOT_EDIT && (
        <TimeSlotsEdit values={values} handleSlotEdit={handleSlotEdit} />
      )}
    </>}

    </>
  );
};

export default TimeSlots;
