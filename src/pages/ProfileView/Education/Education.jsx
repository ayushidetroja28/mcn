import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";

import { apiUserProfile } from "../../../axiosCommon";
import { educationValues } from "../../../constants/InitialValues";
import { apiUrl } from "../../../constants/apiUrl";
import { navPaths } from "../../../constants/paths";
import "./Education.styles.scss";
import EducationEdit from "./EducationEdit";
import EducationList from "./EducationList";
import EducationSaveData from "./EducationSaveData";
import EducationView from "./EducationView";
import { getCandidateProfileAPI, getCandidateRankCardAPI } from "../../../services/slices/authSlice";
import { getTokenTransactionsApi } from "../../../services/slices/tokenSlice";
import moment from "moment";
import { ButtonComponent, Loader } from "../../../components";
import * as Icon from "react-feather";
import { toast } from "react-toastify";
import EducationAdd from "./EducationAdd";
import { getCEPActions } from "../../../services/slices/cepSlice";
const { v4: uuidv4 } = require("uuid");

const Education = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [values, setValues] = useState([{
    education_id: uuidv4(),
    major: "",
    course: "",
    degree: "",
    university: "",
    college: "",
    completion_year: "",
    result_type: "",
    percentage: 0,
    cgpa: 0,
    grade: "",
    country: "",
  }]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const pathName = location?.pathname;

  const { response } = useSelector((state) => state?.personalInfo?.data);

  const educationalDetails = response?.educational_details;
  const formats = ["MMM YYYY", "MM/YYYY", "MM-YYYY", "DD/MM/YYYY", "YYYY"];

  const loadValues = () => {
    if (educationalDetails?.length > 0) {
      const data = [];

      educationalDetails?.map((item) => {
        data.push({
          education_id: item.education_id || uuidv4(),
          major: item.major,
          grade: item.grade,
          university: item.university,
          college: item.college,
          degree: item.degree,
          course: item.course,
          result_type: item.result_type,
          gpa: item?.result_type === "Not Applicable" ? 0 : item.result_type === "CGPA" ? item.cgpa : 0,
          percentage: item?.result_type === "Not Applicable" ? 0 : item.result_type === "Percentage" ? item.percentage : 0,
          completion_year: item.completion_year ? moment(item.completion_year, formats, true).format("YYYY") : '',
          country: item?.country || "",
        })
      })
      setValues(data);
    } else {
      setValues([{
        education_id: uuidv4(),
        major: "",
        course: "",
        degree: "",
        university: "",
        college: "",
        completion_year: "",
        result_type: "",
        percentage: 0,
        cgpa: 0,
        grade: "",
        country: "",
      }]);
    }
  };


  useEffect(() => {
    const token = localStorage.getItem("token");
    const headers = {
      headers: { Authorization: `Bearer ${token}` },
    };
    dispatch(postPersonalInfo(headers));
    dispatch(
      getCandidateProfileAPI({
        candidate_ids: [Number(localStorage.getItem("user_id"))],
      })
    );
    dispatch(getTokenTransactionsApi());
  }, []);

  const onClickSubmitButton = ({ value, id }) => {
    setIsLoading(true);
    onsubmit({ value: value, id: id });
  }

  const onsubmit = async ({ value, id }) => {
    let dataArr = [];
    if (id) {
      dataArr = [...educationalDetails];
      const index = educationalDetails.findIndex((item) => item.education_id === id);
      if (index !== -1) {
        dataArr[index] = {
          education_id: value?.[0]?.education_id || uuidv4(),
          major: value?.[0]?.major,
          grade: value?.[0]?.grade,
          university: value?.[0]?.university,
          college: value?.[0]?.college,
          degree: value?.[0]?.degree,
          course: value?.[0]?.course,
          result_type: value?.[0]?.result_type,
          gpa: value?.[0]?.result_type === "Not Applicable" ? 0 : value?.[0]?.result_type === "CGPA" ? value?.[0]?.cgpa : 0,
          percentage: value?.[0]?.result_type === "Not Applicable" ? 0 : value?.[0]?.result_type === "Percentage" ? value?.[0]?.percentage : 0,
          completion_year: value?.[0]?.completion_year ? moment(value?.[0]?.completion_year, formats, true).format("YYYY") : '',
          country: value?.[0]?.country || "",
        }
      }
    } else {
      value?.map((item) => {
        dataArr.push({
          education_id: item.education_id || uuidv4(),
          major: item.major,
          grade: item.grade,
          university: item.university,
          college: item.college,
          degree: item.degree,
          course: item.course,
          result_type: item.result_type,
          gpa: item?.result_type === "Not Applicable" ? 0 : item.result_type === "CGPA" ? item.cgpa : 0,
          percentage: item?.result_type === "Not Applicable" ? 0 : item.result_type === "Percentage" ? item.percentage : 0,
          completion_year: item.completion_year ? moment(item.completion_year, formats, true).format("YYYY") : '',
          country: item?.country || "",
        })
      })
    }


    const payload = {
      educational_details: dataArr,
    };

    try {
      const res = await apiUserProfile.post(apiUrl.USER_PROFILE, payload);
      const data = res.data;

      if (data.statusCode === 200) {
        setIsLoading(false);
        dispatch(postPersonalInfo());
        dispatch(getCandidateRankCardAPI());
        dispatch(getCEPActions()).then((response) => {
          let status = response.data.response;
          if (status?.onboarded === "pending") {
            navigate("/profileview/personalInfo/all");
          } else if (status?.onboarded === "done") {
            navigate("/explore/trainings");
          }
        })

      } else {
        toast.error('Something went wrong!')
        setIsLoading(false);
      }
    } catch (error) {
      toast.error('Something went wrong!')
      setIsLoading(false);
      const statusCode = error?.response?.status;
      if (statusCode === 401) {
        if (window.location.search) {
          localStorage.setItem("last_path", window.location.pathname + window.location.search);
        } else {
          localStorage.setItem("last_path", window.location.pathname);
        };
        window.location = `/signin`;
      }
    }
  };

  useEffect(() => {
    if (educationalDetails === null || educationalDetails === undefined) {
      navigate(navPaths.EDUCATION_ADD);
    }
    loadValues();
  }, [educationalDetails]);

  useEffect(() => {
    dispatch(postPersonalInfo());
  }, []);

  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 500);
  }, [])

  return (
    <>
      {isLoading && <Loader />}
      {pathName === "/profileview/education" &&
        response?.educational_details !== null ? (
        <EducationList data={values} />
      ) : pathName === "/profileview/education" &&
        response?.educational_details === null ? (
        <EducationAdd dataValues={values} onClickSubmitButton={onClickSubmitButton} />
      ) : (
        <></>
      )}

      {pathName.includes(navPaths.EDUCATION_VIEW) && (
        <EducationView data={educationalDetails} />
      )}

      {(pathName === navPaths.EDUCATION_ADD ||
        pathName.includes(navPaths.EDUCATION_EDIT)) && (
          <EducationAdd dataValues={values} onClickSubmitButton={onClickSubmitButton} />
        )}

    </>
  );
};

export default Education;
