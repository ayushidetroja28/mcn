import React, { useEffect, useState } from "react";
import "./Schedule.scss";
import ScheduleStepForm from "./ScheduleStepForm";
import Breadcrumbs from "../../../components/Breadcrumbs";
import { interviewValues } from "../../../constants/InitialValues";
import axios from "axios";
import { techSkill } from "../../../utils/utils";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getInterviewByIDAPI } from "../../../services/slices/sessionSlice";
import { Loader } from "../../../components";
import _ from 'lodash';

const ScheduleInterview = ({ data }) => {
  const location = useLocation();
  const id = location.search.replaceAll("?id=", "");
  const [values, setValues] = useState(interviewValues);
  const [cepPlanID, setCEPPlanID] = useState(null);

  const [skillTree, setSkillTree] = useState(null);
  const [load, setLoad] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (id && data?.api_main_route) {
      dispatch(
        getInterviewByIDAPI({
          path: `${data?.api_main_route}?id=${id}&count=1&page=1`,
        })
      );
    }
  }, [id, data]);

  const { candidateProfileData } = useSelector((state) => state.auth);

  const { getInterviewByIDData, loading } = useSelector(
    (state) => state.session
  );

  useEffect(() => {
    techSkill(setSkillTree, setLoad, load, axios, candidateProfileData?.domain);
  }, []);

  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    if (skillTree) {
      let skills = JSON.parse(JSON.stringify(skillTree));
      let rev = skills.reverse();
      let data = _.uniqBy(rev, function (e) {
        return e.value;
      });
      setFiltered(data);
    }
  }, [skillTree]);

  useEffect(() => {
    if (getInterviewByIDData?.id) {
      let values = Object.values(getInterviewByIDData?.requested_time_slots);
      let v = {};
      v.subject = getInterviewByIDData?.subject;
      v.description = getInterviewByIDData?.description;
      setCEPPlanID(getInterviewByIDData?.cep_plan_id || null);
      v.interviewType = "skilBasedInterview";
      v.skills_and_level = getInterviewByIDData?.skills_and_level;
      if (data.type === "interview") {
        v.interview_type = getInterviewByIDData?.interview_type;
        v.interviewer_id = getInterviewByIDData?.interviewer_id;
        v.interview_date = getInterviewByIDData?.interview_date;
      } else if (data.type === "mentor") {
        v.interviewer_id = getInterviewByIDData?.mentor_id;
        v.interview_date = getInterviewByIDData?.mentoring_date;
      } else if (data.type === "coach") {
        v.interviewer_id = getInterviewByIDData?.coach_id;
        v.interview_date = getInterviewByIDData?.coaching_date;
      }
      v.requested_time_slots = values;
      v.time_slots = [];

      setValues(v);
    }
  }, [getInterviewByIDData]);

  return (
    <>
      {loading && <Loader />}
      <div className="schedule-topbar">
        <Breadcrumbs
          breadCrumbTitle={data?.breadcrumbs?.[2]}
          breadCrumbParent={{ name: "Home", route: "/survey" }}
          breadCrumbParent2={{
            name: `${data?.breadcrumbs?.[0]}`,
            route: "/survey",
          }}
          breadCrumbParent3={{
            name: `${data?.breadcrumbs?.[1]}`,
            route: "/survey",
          }}
          breadCrumbActive={data?.breadcrumbs?.[2]}
        />
      </div>
      <div className="step-form-div">
        <ScheduleStepForm
          cepPlanID={cepPlanID}
          values={values}
          data={data}
          skillTree={filtered}
          id={id}
        />
      </div>
    </>
  );
};

export default ScheduleInterview;
