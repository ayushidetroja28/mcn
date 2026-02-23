import { Form, Formik } from "formik";
import React, { useEffect, useState } from "react";
import { Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { AskFeedbackGirl, CoinCounter } from "../../../assets";
import SkillToggle from "../../../components/From/SkillToggle";
import { getTokenForTaskApi } from "../../../services/slices/tokenSlice";
import { skillValidation } from "../../../validations/Validations";
import NextBtnFooter from "../NextBtnFooter";
import SoftSkillBox from "./SoftSkillBox";
import TechSkillBox from "./TechSkillBox";
import { ButtonComponent } from "../../../components";
import axios from "axios";
import { toast } from "react-toastify";
import { apiUserProfile } from "../../../axiosCommon";
import { apiUrl } from "../../../constants/apiUrl";
import { getCandidateRankCardAPI } from "../../../services/slices/authSlice";
import { useNavigate } from "react-router-dom";


const SoftSkillsEdit = ({ values, techValues }) => {

  const { softSkillData } = useSelector((state) => state?.auth);
  const [loader, setLoader] = useState(false);
  const [skills, setSkills] = useState([]);
  const [techSkills, setTechSkills] = useState([]);
  const { getAllSkillData } = useSelector((state) => state?.profile);
  const [selectedSoftSkills, setSelectedSoftSkills] = useState(values || []);
  const [selectedTechSkills, setSelectedTechSkills] = useState(techValues || []);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (softSkillData?.length > 0) {
      let a = [];
      softSkillData?.map((item) => {
        a.push(item?.name)
      })
      setSkills(a);
    }
  }, [softSkillData])

  useEffect(() => {
    if (getAllSkillData?.length > 0) {
      let a = [];
      getAllSkillData?.map((item) => {
        a.push({ id: Number(item?.id), name: item?.name, level: 1 })
      })
      setTechSkills(a);
    }
  }, [getAllSkillData])

  const clickOnSave = async () => {
    const payload = {
      softskills: selectedSoftSkills.toString(),
      technical_skills: {
        skill: selectedTechSkills,
        skill_experience: [],
        user_skills: [],
      },
    };
    try {
      const response = await apiUserProfile.post(apiUrl.USER_PROFILE, payload);
      const mainRes = response.data;

      if (mainRes?.statusCode === 200) {
        dispatch(getCandidateRankCardAPI());
        navigate("/profileview/experience");
      } else {
        toast.error('Something went wrong!');
      }
      setLoader(false);
    } catch (error) {
      toast.error('Something went wrong!')
      // setIsLoading(false);
      const statusCode = error?.response?.status;
      if (statusCode === 401) {
        if (window.location.search) {
          localStorage.setItem("last_path", window.location.pathname + window.location.search);
        } else {
          localStorage.setItem("last_path", window.location.pathname);
        }
        window.location = `/signin`;

      }
    }


  }


  return (
    <>
      <div className='step-header' id="profile_soffskill_head">Skills</div>
      <TechSkillBox availableSkills={techSkills} setSelectedTechSkills={setSelectedTechSkills} selectedTechSkills={selectedTechSkills} />
      <SoftSkillBox availableSkills={skills} setSelectedSoftSkills={setSelectedSoftSkills} selectedSoftSkills={selectedSoftSkills} />

      <div style={{ "maxWidth": "800px" }} className="d-flex justify-content-end align-items-end mt-2">
        <ButtonComponent
          id={`profile_SAVE_DATA_btn`}
          disabled={selectedSoftSkills?.length === 0 || selectedTechSkills?.length === 0}
          className={`rounded-1 enable`}
          name={"SAVE & CONTINUE"}
          onClick={() => {
            setLoader(true);
            clickOnSave()
          }}
        />
      </div>
    </>
  );
};

export default SoftSkillsEdit;
