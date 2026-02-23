import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { Loader } from "../../../components";
import { technicalSkillsValues } from "../../../constants/InitialValues";
import { navPaths } from "../../../constants/paths";
import { getProfessionalProfileAPI } from "../../../services/slices/professionalSlice";
import TechnicalSkillsEdit from "./TechnicalSkillsEdit";
import TechnicalSkillsView from "./TechnicalSkillsView";

const TechnicalSkills = ({ skillTree, load }) => {
  const [values, setValues] = useState(technicalSkillsValues);
  const [initData, setInitData] = useState([]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const pathName = location?.pathname;
  const { professionalData } = useSelector((state) => state.professional);

  const technicalSkills = professionalData;

  const loadValues = () => {
    const data = { ...values };
    data.technicalSkills = technicalSkills?.technical_skills;
    setValues(data);
  };

  useEffect(() => {
    dispatch(getProfessionalProfileAPI());
  }, []);

  const handleProfileEdit = (values) => {
    const token = localStorage.getItem("token");
    const headers = {
      headers: { Authorization: `Bearer ${token}` },
    };

    const payload = {
      technical_skills: {
        skill: values.technicalSkills,
      },
    };
  };

  useEffect(() => {
    loadValues();
  }, [technicalSkills]);

  useEffect(() => {
    if (technicalSkills?.technical_skills?.length > 0) {
      let a = [];
      technicalSkills?.technical_skills?.map((item) => a.push(item?.name + "_" + item?.id));
      setInitData(a);
    }
    ((technicalSkills?.technical_skills === null || technicalSkills?.technical_skills === undefined)) && navigate("/professional/technicalSkills/edit")
  }, [technicalSkills?.technical_skills])

  console.log("-------load----", load);

  return (
    <>
      {/* {load === true ? <> */}
      {<>
        {pathName === navPaths.PROFESSIONAL_TECHNICAL_SKILLS_MAIN && (
          <TechnicalSkillsView data={technicalSkills} />
        )}
        {pathName === navPaths.PROFESSIONAL_TECHNICAL_SKILLS_EDIT && (
          <TechnicalSkillsEdit
            technicalSkills={technicalSkills}
            initData={initData}
            skillTree={skillTree}
          />
        )}
      </>}
      {/* </> : <Loader />} */}

    </>
  );
};

export default TechnicalSkills;
