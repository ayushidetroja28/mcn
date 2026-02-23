import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useParams } from "react-router-dom";
import { Loader } from "../../../components";
import { recruiterInterviewValues } from "../../../constants/InitialValues";
import { getCandidateProfileAPI } from "../../../services/slices/authSlice";
import "./Schedule.scss";
import ScheduleStepForm from "./ScheduleStepForm";

const MatchCandidateSchedule = () => {
  const location = useLocation();
  const { id } = useParams();
  const [values, setValues] = useState(recruiterInterviewValues);
  const dispatch = useDispatch();

  useEffect(() => {
    if (id) {
      dispatch(getCandidateProfileAPI({ candidate_ids: [Number(id)] }));
    }
  }, [id]);

  const { candidateProfileData, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    if (candidateProfileData) {
      let v = {};
      v.subject = '';
      v.description = '';
      v.skills_and_level = candidateProfileData?.skill ? JSON.parse(candidateProfileData?.skill) : [];
      v.interview_type = '';
      v.interviewer_id = '';
      v.interview_date = '';
      v.requested_time_slots = [];
      v.time_slots = [];

      setValues(v);
    }
  }, [candidateProfileData]);

  return (
    <>
      {loading && <Loader />}
      {/* <div className="schedule-topbar">
        <Breadcrumbs
          breadCrumbTitle={'Schedule Interview'}
          breadCrumbParent={{ name: "Home", route: "/survey" }}
          breadCrumbParent2={{
            name: `Candidate`,
            route: "/",
          }}
          breadCrumbParent3={{
            name: `Schedule Interview`,
            route: "/survey",
          }}
          breadCrumbActive={'Schedule Interview'}
        />
      </div> */}
      <div className="step-form-div">
        <ScheduleStepForm
          values={values}
          id={id}
        />
      </div>
    </>
  );
};

export default MatchCandidateSchedule;
