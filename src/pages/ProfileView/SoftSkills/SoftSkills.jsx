import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { skillValues } from "../../../constants/InitialValues";
import { getCandidateProfileAPI, getCandidateRankCardAPI, softSkillAPI } from "../../../services/slices/authSlice";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";
import SoftSkillsEdit from "./SoftSkillsEdit";
import SoftSkillsView from "./SoftSkillsView";
import "./softSkills.styles.scss";
import { getTokenTransactionsApi } from "../../../services/slices/tokenSlice";
import { ButtonComponent } from "../../../components";
import { toast } from "react-toastify";
import TechSkillBox from "./TechSkillBox";
import { getAllSkillAPI } from "../../../services/slices/profileSlice";

const SoftSkills = () => {
  const [values, setValues] = useState([]);
  const [techValues, setTechValues] = useState([]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const pathName = location?.pathname;
  const { response } = useSelector((state) => state?.personalInfo?.data);
  const { candidateProfileData } = useSelector((state) => state?.auth);
  const softskills = response?.softskills?.softskills;
  const technicalSkills = response?.technical_skills?.skill;
  console.log("----technicalSkills------", technicalSkills);
  console.log("----softskills------", softskills);

  useEffect(() => {
    dispatch(getAllSkillAPI());
  }, [])

  const loadValues = () => {
    let data = { ...values };
    data = softskills && softskills?.split(",");
    setValues(data);

    let data1 = { ...techValues };
    data1 = technicalSkills;
    setTechValues(data1);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const headers = {
      headers: { Authorization: `Bearer ${token}` },
    };
    dispatch(postPersonalInfo(headers));
    dispatch(getCandidateProfileAPI({
      "candidate_ids": [
        Number(localStorage.getItem("user_id"))
      ]
    }));
    dispatch(getTokenTransactionsApi());
    dispatch(softSkillAPI());
  }, []);

  useEffect(() => {
    loadValues();
    if (technicalSkills === null || technicalSkills?.length === 0 || technicalSkills === undefined || softskills === null || softskills === undefined) {
      navigate("/profileview/softSkills/edit");
    }
  }, [softskills, technicalSkills]);

  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 500);
  }, [])

  return (
    <>
      {pathName === "/profileview/softSkills" && (
        <SoftSkillsView data={softskills} technicalSkills={technicalSkills} />
      )}
      {pathName === "/profileview/softSkills/edit" && (
        <SoftSkillsEdit values={values} techValues={techValues} />
      )}


    </>
  );
};

export default SoftSkills;
