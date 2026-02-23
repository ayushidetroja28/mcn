import { useState } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Loader } from "../../../components";
import Breadcrumbs from "../../../components/Breadcrumbs";
import { instructorTrainingValues } from "../../../constants/InitialValues";
import "./Schedule.scss";
import ScheduleStepForm from "./ScheduleStepForm";

const ScheduleTraining = () => {
  const location = useLocation();
  const [values, setValues] = useState(instructorTrainingValues);

  const { postMeetingOperationData, loading } = useSelector(
    (state) => state.meetingOperation
  );


  return (
    <>
      {loading && <Loader />}
      <div className="schedule-topbar">
        <Breadcrumbs
          breadCrumbTitle={'Meeting'}
          breadCrumbParent={{ name: "Home", route: "/survey" }}
          breadCrumbActive={'Schedule Meeting'}
        />
      </div>
      <div className="step-form-div">
        <ScheduleStepForm
          values={values} />
      </div>
    </>
  );
};

export default ScheduleTraining;
