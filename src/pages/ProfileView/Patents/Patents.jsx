import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { patentsValues } from "../../../constants/InitialValues";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";
import PatentsEdit from "./PatentsEdit";
import PatentsView from "./PatentsView";

import PatentsList from "./PatentsList";
import PatentsSaveData from "./PatentsSaveData";

import { ButtonComponent, Loader } from "../../../components";
import { navPaths } from "../../../constants/paths";
import { getCandidateProfileAPI, getCandidateRankCardAPI } from "../../../services/slices/authSlice";
import "./Patents.style.scss";
import { apiUserProfile } from "../../../axiosCommon";
import { apiUrl } from "../../../constants/apiUrl";
import { getTokenTransactionsApi } from "../../../services/slices/tokenSlice";
import { toast } from "react-toastify";
const { v4: uuidv4 } = require('uuid');

const Patents = () => {

  const [isLoading, setIsLoading] = useState(false);
  const [values, setValues] = useState(patentsValues);
  const [patentsReduxValues, setPatentsReduxValues] = useState([]);
  const [allPatentsData, setAllPatentsData] = useState([]);
  const [patentsSavedArray, setPatentsSavedArray] = useState([]);
  const [filteredPatentsData, setFilteredPatentsData] = useState([]);
  let { id: idparams } = useParams();

  const { response } = useSelector((state) => state?.personalInfo?.data);
  const patentsDetails = response?.achievements?.patents;

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const pathName = location?.pathname;

  const loadValues = () => {
    const editValues = { ...values };
    if (pathName.includes(navPaths.PATENTS_EDIT)) {
      const data = filteredPatentsData;

      editValues.patent_id = data?.patent_id || uuidv4();
      editValues.patent_no = data?.patent_no;
      editValues.assignee = data?.assignee;
      editValues.status = data?.status;
      editValues.issued_by = data?.issued_by;
      editValues.validity = data?.validity;
      setValues(editValues);
    } else {
      patentsValues.patent_id = uuidv4();
      setValues(patentsValues);
    }
  };

  const handlePatentsRecordSave = (values, isLastStep, step) => {
    let dataArr = [];
    if (pathName.includes(navPaths.PATENTS_EDIT)) {
      const data = allPatentsData?.filter((d) => d.id !== Number(idparams));
      dataArr = data;
    } else {
      dataArr = allPatentsData;
    }
    const newArray = dataArr ? [...dataArr] : [];
    const savedArray = [...patentsSavedArray];

    const data = {
      id: values.id,
      patent_id: values?.patent_id || uuidv4(),
      patent_no: values?.patent_no,
      assignee: values?.assignee,
      status: values?.status,
      issued_by: values?.issued_by,
      validity: values?.validity,
    };

    if (step === 0) {
      newArray.push(data);
      savedArray.push(data);
    } else {
      let index = newArray.findIndex((item) => item?.patent_id === values?.patent_id);
      if (index !== -1) {
        newArray[index] = data;
        savedArray[index] = data;
      }
    }

    setAllPatentsData(newArray);
    if (!isLastStep) {
      handlePatentsSubmitSteps(newArray);
    } else {
      setPatentsSavedArray(savedArray);
    }

    setTimeout(() => {
      isLastStep && navigate(navPaths.PATENTS_RECORD);
    }, [500]);
  };

  const handlePatentsSubmitSteps = async (newArray) => {
    const dataArr = newArray.map(({ id, ...rest }) => ({
      ...rest,
    }));
    const awardsData =
      response?.achievements?.awards &&
      JSON.parse(response?.achievements?.awards || [])?.map((obj, index) => ({
        ...obj,
        id: index + 1,
      }));
    const payload = {
      achievements: {
        patents: dataArr,
        awards: response?.achievements?.awards ? awardsData : null,
      },
    };

    try {
      const res = await apiUserProfile.post(apiUrl.USER_PROFILE, payload);
      const data = res.data;
      setIsLoading(false);
      if (data.statusCode === 200) {
        dispatch(getCandidateProfileAPI({
          "candidate_ids": [
            Number(localStorage.getItem("user_id"))
          ]
        }));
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

  const handlePatentsSubmit = async () => {
    const dataArr = allPatentsData.map(({ id, ...rest }) => ({
      ...rest,
    }));
    const awardsData =
      response?.achievements?.awards &&
      JSON.parse(response?.achievements?.awards || [])?.map((obj, index) => ({
        ...obj,
        id: index + 1,
      }));
    const payload = {
      achievements: {
        patents: dataArr,
        awards: response?.achievements?.awards ? awardsData : null,
      },
    };

    try {
      const res = await apiUserProfile.post(apiUrl.USER_PROFILE, payload);
      const data = res.data;
      if (data.statusCode === 200) {
        setIsLoading(false);
        dispatch(postPersonalInfo());
        setPatentsSavedArray([]);
        dispatch(getCandidateRankCardAPI());
        navigate("/profileview/education");
      } else {
        toast.error('Something went wrong!')
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      toast.error('Something went wrong!')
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
    const updatedData =
      patentsDetails &&
      JSON.parse(patentsDetails || [])?.map((obj, index) => ({
        ...obj,
        id: index + 1,
      }));
    setPatentsReduxValues(updatedData);

    (patentsDetails === null || patentsDetails === undefined || patentsDetails === '[]') &&
      navigate(navPaths.PATENTS_ADD);
  }, [patentsDetails]);

  useEffect(() => {
    const data = patentsReduxValues?.find((d) => d.id === Number(idparams));
    setFilteredPatentsData(data);
    // console.log("-----patentsReduxValues-----", patentsReduxValues);
    // console.log("-----data-----", data);
  }, [pathName, patentsReduxValues]);

  useEffect(() => {
    loadValues();
  }, [filteredPatentsData]);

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
    const allDataArry =
      patentsReduxValues &&
      patentsReduxValues?.map((d) => {
        return {
          id: d?.id,
          patent_id: d?.patent_id || uuidv4(),
          patent_no: d?.patent_no,
          assignee: d?.assignee,
          status: d?.status,
          issued_by: d?.issued_by,
          validity: d?.validity,
        };
      });

    setAllPatentsData(allDataArry);
  }, [patentsReduxValues]);

  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 500);
  }, [])

  return (
    <>
      {isLoading && <Loader />}
      {(pathName === navPaths.PATENTS_MAIN && patentsDetails !== null) ? (
        <PatentsList data={patentsReduxValues} />
      ) : pathName === navPaths.PATENTS_MAIN && patentsDetails === null ? (
        <PatentsEdit
          values={values}
          handlePatentsRecordSave={handlePatentsRecordSave}
        />
      ) : <></>}

      {pathName.includes(navPaths.PATENTS_VIEW) && (
        <PatentsView data={filteredPatentsData} />
      )}

      {(pathName === navPaths.PATENTS_ADD ||
        pathName.includes(navPaths.PATENTS_EDIT)) && (
          <PatentsEdit
            values={values}
            handlePatentsRecordSave={handlePatentsRecordSave}
          />
        )}

      {pathName === navPaths.PATENTS_RECORD && (
        <PatentsSaveData
          data={patentsSavedArray ? patentsSavedArray : []}
          handlePatentsSubmit={handlePatentsSubmit}
        />
      )}

    </>
  );
};

export default Patents;
