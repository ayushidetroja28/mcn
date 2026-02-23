import React, { useState } from "react";
import { interviewValues } from "../../../../constants/InitialValues";
import "./Schedule.scss";
import ScheduleStepForm from "./ScheduleStepForm";
import { useSelector } from "react-redux";
import { useEffect } from "react";

const ScheduleCEPInterview = () => {
  const [values, setValues] = useState(interviewValues);
  const [techSkill, setSkill] = useState([]);

  const { candidateProfileData } = useSelector((state) => state.auth);

  useEffect(() => {
    if (candidateProfileData?.skill) {
      setSkill(JSON.parse(candidateProfileData.skill));
    }
  }, [candidateProfileData])

  return (
    <>
      <div className="">
        {<ScheduleStepForm values={values} techSkill={techSkill} />}
      </div>
    </>
  );
};

export default ScheduleCEPInterview;
