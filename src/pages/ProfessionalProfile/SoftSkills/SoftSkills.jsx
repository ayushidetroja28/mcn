import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { skillValues } from "../../../constants/InitialValues";
import { navPaths } from "../../../constants/paths";
import { getProfessionalProfileAPI, postProfessionalProfileAPI } from "../../../services/slices/professionalSlice";
import SoftSkillsEdit from "./SoftSkillsEdit";
import SoftSkillsView from "./SoftSkillsView";
import "./softSkills.styles.scss";
import { softSkillAPI } from "../../../services/slices/authSlice";

const SoftSkills = () => {
  const [values, setValues] = useState(skillValues);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const pathName = location?.pathname;
  const { professionalData } = useSelector((state) => state.professional);

  const softskills = professionalData?.softskills;

  const loadValues = () => {
    const data = { ...values };
    data.skill = softskills && softskills;
    setValues(data || []);
  };

  useEffect(() => {
    dispatch(getProfessionalProfileAPI());
    dispatch(softSkillAPI());
  }, []);

  const handleSkillsEdit = (values) => {
    const data = values.skill;
    const payload = {
      softskills: data,
    };

    dispatch(postProfessionalProfileAPI(payload)).then((res) => {
      if (res.data.statusCode === 200) {
        // setIsLoading(false);
        navigate(navPaths.PROFESSIONAL_EXPERIENCE_MAIN);
      } else {
        // setIsLoading(false);
      }
    })
  };

  useEffect(() => {
    loadValues();
  }, [softskills]);

  return (
    <>{(softskills === null || softskills === undefined) ? <>
      <SoftSkillsEdit values={values} handleSkillsEdit={handleSkillsEdit} />
    </> : <>
      {pathName === navPaths.PROFESSIONAL_SOFT_SKILLS_MAIN && (
        <SoftSkillsView data={softskills} />
      )}
      {pathName === navPaths.PROFESSIONAL_SOFT_SKILLS_EDIT && (
        <SoftSkillsEdit values={values} handleSkillsEdit={handleSkillsEdit} />
      )}
    </>}

    </>
  );
};

export default SoftSkills;
