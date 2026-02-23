import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";
import ExperienceView from "./ExperienceView";

import moment from "moment";
import { apiUserProfile } from "../../../axiosCommon";
import { Loader } from "../../../components";
import { apiUrl } from "../../../constants/apiUrl";
import { navPaths } from "../../../constants/paths";
import { getCandidateProfileAPI } from "../../../services/slices/authSlice";
import { getTokenTransactionsApi } from "../../../services/slices/tokenSlice";
import "./Experience.styles.scss";
import ExperienceAdd from "./ExperienceAdd";
import ExperienceAsk from "./ExperienceAsk";
import ExperienceList from "./ExperienceList";
const { v4: uuidv4 } = require('uuid');


const Experience = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [values, setValues] = useState([{
    exp_id: uuidv4(),
    company_name: "",
    designation: "",
    location: "",
    start_date: "",
    end_date: "",
    is_current_company: false,
    domain: "",
    project_description: "",
    responsibilities: "",
    skills: "",
    awards: "",
  }]);

  const { response } = useSelector((state) => state?.personalInfo?.data);
  const experienceDetails = response?.experience_details?.work_details;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const pathName = location?.pathname;

  const loadValues = () => {
    if (experienceDetails === null) {
      setValues([{
        exp_id: uuidv4(),
        company_name: "",
        designation: "",
        location: "",
        start_date: "",
        end_date: "",
        is_current_company: false,
        domain: "",
        project_description: "",
        responsibilities: "",
        skills: "",
        awards: "",
      }]);
    } else {
      if (experienceDetails?.length > 0) {
        const data = [];

        experienceDetails?.map((item) => {
          let project = {};
          try {
            project = item?.projects?.[0]?.summary && JSON.parse(item?.projects?.[0]?.summary);
          } catch (error) {
            console.error("Layout change.")
          }
          data.push({
            exp_id: item.exp_id || uuidv4(),
            company_name: item.company_name,
            designation: item.designation,
            city: item.city,
            start_date: item?.start_date,
            end_date: item?.end_date,
            is_current_company: item?.is_current_company === 1 ? true : false,
            domain: project?.domain || "",
            project_description: project?.project_description || "",
            responsibilities: project?.responsibilities || "",
            skills: project?.skills || "",
            awards: project?.awards || "",

          })
        })
        setValues(data);
      } else {
        setValues([{
          exp_id: uuidv4(),
          company_name: "",
          designation: "",
          location: "",
          start_date: "",
          end_date: "",
          is_current_company: false,
          domain: "",
          project_description: "",
          responsibilities: "",
          skills: "",
          awards: "",
        }]);
      }
    }
  };

  const onClickSubmitButton = ({ value, id }) => {
    setIsLoading(true);
    onsubmit({ value: value, id: id });
  }

  const onsubmit = async ({ value, id }) => {
    let dataArr = [];
    if (id) {
      dataArr = [...experienceDetails];
      const index = experienceDetails.findIndex((item) => item.exp_id === id);
      if (index !== -1) {
        dataArr[index] = {
          exp_id: value?.[0].exp_id || uuidv4(),
          company_name: value?.[0].company_name,
          designation: value?.[0].designation,
          city: value?.[0].city,
          start_date: value?.[0]?.start_date ? moment(value?.[0]?.start_date).format("YYYY/MM/DD") : '',
          end_date: value?.[0]?.end_date ? moment(value?.[0]?.end_date).format("YYYY/MM/DD") : '',
          is_current_company: value?.[0]?.is_current_company ? 1 : 0,
          projects: [
            {
              summary: JSON.stringify({
                domain: value?.[0]?.domain || "",
                project_description: value?.[0]?.project_description || "",
                responsibilities: value?.[0]?.responsibilities || "",
                skills: value?.[0]?.skills || "",
                awards: value?.[0]?.awards || "",
              }),
            },
          ],
        }
      }
    } else {
      value?.map((item) => {
        dataArr.push({
          exp_id: item.exp_id || uuidv4(),
          company_name: item.company_name,
          designation: item.designation,
          city: item.city,
          start_date: item?.start_date ? moment(item?.start_date).format("YYYY/MM/DD") : '',
          end_date: item?.end_date ? moment(item?.end_date).format("YYYY/MM/DD") : '',
          is_current_company: item?.is_current_company ? 1 : 0,
          projects: [
            {
              summary: JSON.stringify({
                domain: item?.domain || "",
                project_description: item?.project_description || "",
                responsibilities: item?.responsibilities || "",
                skills: item?.skills || "",
                awards: item?.awards || "",
              }),
            },
          ],
        })
      })
    }
    const payload = {
      experience_details: {
        work_details: dataArr,
      },
    };

    console.log("----payload----", payload);


    try {
      const response = await apiUserProfile.post(apiUrl.USER_PROFILE, payload);
      const data = response.data;
      setIsLoading(false);
      if (data.statusCode === 200) {
        dispatch(getCandidateProfileAPI({
          "candidate_ids": [
            Number(localStorage.getItem("user_id"))
          ]
        }));
        navigate("/profileview/education");
      } else {
        // toast.error('Something went wrong!')
      }

    } catch (error) {
      setIsLoading(false);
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

  };


  useEffect(() => {
    if (experienceDetails === null || experienceDetails === undefined || experienceDetails?.length === 0) {
      if (response?.personal_details?.total_experience === null) {
        navigate(navPaths.EXPERIENCE_ASK)
      } else {
        navigate(navPaths.EXPERIENCE_ADD)
      }
    }
    loadValues();
  }, [experienceDetails]);

  useEffect(() => {
    dispatch(postPersonalInfo());
    dispatch(getCandidateProfileAPI({
      "candidate_ids": [
        Number(localStorage.getItem("user_id"))
      ]
    }));
    dispatch(getTokenTransactionsApi());
  }, []);


  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 500);
  }, [])

  return (
    <>
      {isLoading && <Loader />}
      {pathName === navPaths.EXPERIENCE_ASK && (
        <ExperienceAsk data={response} />
      )}
      {pathName === navPaths.EXPERIENCE_MAIN && (
        <ExperienceList data={values} />
      )}

      {pathName.includes(navPaths.EXPERIENCE_VIEW) && (
        <ExperienceView data={experienceDetails} />
      )}

      {(pathName === navPaths.EXPERIENCE_ADD ||
        pathName.includes(navPaths.EXPERIENCE_EDIT)) && (
          <ExperienceAdd
            dataValues={values}
            onClickSubmitButton={onClickSubmitButton}
          />
        )}


    </>
  );
};

export default Experience;
