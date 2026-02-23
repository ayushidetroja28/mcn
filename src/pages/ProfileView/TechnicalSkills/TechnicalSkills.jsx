import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { ButtonComponent, Loader } from "../../../components";
import { technicalSkillsValues } from "../../../constants/InitialValues";
import { getCandidateProfileAPI } from "../../../services/slices/authSlice";
import TechnicalSkillsEdit from "./TechnicalSkillsEdit";
import TechnicalSkillsView from "./TechnicalSkillsView";
import { getTokenTransactionsApi } from "../../../services/slices/tokenSlice";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";
import _ from "lodash";

const TechnicalSkills = ({ skillTree, load, done }) => {
  const [values, setValues] = useState(technicalSkillsValues);
  const [initData, setInitData] = useState([]);
  // const [load, setLoad] = useState(false);
  const [filtered, setFiltered] = useState([]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const pathName = location?.pathname;
  const { response } = useSelector((state) => state?.personalInfo?.data);
  const technicalSkills = response?.technical_skills;

  const loadValues = () => {
    const data = { ...values };
    data.technicalSkills = technicalSkills?.skill;
    setValues(data);
  };

  useEffect(() => {
    dispatch(getCandidateProfileAPI({
      "candidate_ids": [
        Number(localStorage.getItem("user_id"))
      ]
    }));
    dispatch(getTokenTransactionsApi());
    dispatch(postPersonalInfo())
  }, []);


  useEffect(() => {
    loadValues();
  }, [technicalSkills, load]);

  useEffect(() => {
    if (load) {
      if (technicalSkills?.skill?.length > 0) {
        let a = [];
        technicalSkills?.skill?.map((item) => a.push(item?.name + "_" + item?.id));
        setInitData(a);
      }
      if (technicalSkills?.skill === null || technicalSkills?.skill?.length === 0 || technicalSkills?.skill === undefined) {
        navigate("/profileview/technicalSkills/edit")
      }
    }

  }, [technicalSkills?.skill, load])

  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 500);
  }, [])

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

  return (
    <>
      {(load === true) ? <>
        {<>
          {pathName === "/profileview/technicalSkills" && (
            <TechnicalSkillsView data={technicalSkills} user_skills={technicalSkills?.user_skills?.length > 0 ? technicalSkills?.user_skills : []} />
          )}
          {pathName === "/profileview/technicalSkills/edit" && (
            <TechnicalSkillsEdit
              technicalSkills={technicalSkills}
              initData={initData}
              skillTree={filtered}
              newDomain={response?.personal_details?.domain}
              user_skills={technicalSkills?.user_skills?.length > 0 ? technicalSkills?.user_skills : []}
              load={load}
            />
          )}
        </>}</> : <Loader />}


    </>
  );
};

export default TechnicalSkills;
