import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { experienceValues, proExperienceValues } from "../../../constants/InitialValues";
import ExperienceEdit from "./ExperienceEdit";
import ExperienceView from "./ExperienceView";

import { Loader } from "../../../components";
import { navPaths } from "../../../constants/paths";
import { getProfessionalProfileAPI, postProfessionalProfileAPI } from "../../../services/slices/professionalSlice";
import "./Experience.styles.scss";
import ExperienceList from "./ExperienceList";
import ExperienceSaveData from "./ExperienceSaveData";

const Experience = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [values, setValues] = useState(proExperienceValues);
  const [experienceReduxValues, setExperienceReduxValues] = useState([]);
  const [allExperienceData, setAllExperienceData] = useState([]);
  const [experienceSavedArray, setExperienceSavedArray] = useState([]);
  const [filteredExperienceData, setFilteredExperienceData] = useState([]);
  let { id: idparams } = useParams();

  const { professionalData } = useSelector((state) => state.professional);

  const experienceDetails = professionalData?.work_details;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const pathName = location?.pathname;

  const loadValues = () => {
    const editValues = { ...values };
    if (pathName.includes(navPaths.PROFESSIONAL_EXPERIENCE_EDIT)) {
      const data = filteredExperienceData?.[0];
      editValues.companyName = data?.company_name;
      editValues.designation = data?.designation;
      editValues.startDate = data?.start_date;
      editValues.endDate = data?.end_date;
      editValues.isCurrentCompany = data?.is_current_company === 1 ? true : false;
      setValues(editValues);
    } else {
      setValues(experienceValues);
    }
  };

  const handleExperienceRecordSave = (values) => {
    let dataArr;
    if (pathName === navPaths.PROFESSIONAL_EXPERIENCE_ADD) {
      dataArr = allExperienceData;
    } else if (pathName.includes(navPaths.PROFESSIONAL_EXPERIENCE_EDIT)) {
      const data = allExperienceData?.filter((d) => d.id !== Number(idparams));
      dataArr = data;
    }
    const newArray = dataArr ? [...dataArr] : []
    const savedArray = [...experienceSavedArray];

    const data = {
      company_name: values.companyName,
      start_date: values.startDate,
      end_date: values.endDate,
      designation: values.designation,
      is_current_company: values.isCurrentCompany ? 1 : 0,
    };

    newArray.push(data);
    savedArray.push(data);

    setAllExperienceData(newArray);
    setExperienceSavedArray(savedArray);
    setTimeout(() => {
      navigate(navPaths.PROFESSIONAL_EXPERIENCE_RECORD);
    }, [500]);
  };

  const handleExperienceSubmit = async () => {
    const dataArr = allExperienceData.map(({ id, ...rest }) => ({
      ...rest,
    }));
    const payload = {
      work_details: dataArr,
    };

    dispatch(postProfessionalProfileAPI(payload)).then((res) => {
      if (res.data.statusCode === 200) {
        setIsLoading(false);
        dispatch(getProfessionalProfileAPI());
        navigate(navPaths.PROFESSIONAL_EXPERIENCE_MAIN);
      } else {
        setIsLoading(false);
      }
    })

  };

  useEffect(() => {
    const updatedData =
      experienceDetails &&
      experienceDetails.map((obj, index) => ({
        ...obj,
        id: index + 1,
      }));
    setExperienceReduxValues(updatedData);

    (experienceDetails === null || experienceDetails === undefined) && navigate(navPaths.PROFESSIONAL_EXPERIENCE_ADD)
  }, [experienceDetails]);

  useEffect(() => {
    const data = experienceReduxValues?.filter(
      (d) => d.id === Number(idparams)
    );
    setFilteredExperienceData(data);
  }, [pathName, experienceReduxValues]);

  useEffect(() => {
    loadValues();
  }, [filteredExperienceData]);

  useEffect(() => {
    dispatch(getProfessionalProfileAPI());
  }, []);

  useEffect(() => {
    const allDataArry =
      experienceReduxValues &&
      experienceReduxValues?.map((d) => {
        return {
          id: d?.id,
          company_name: d?.company_name,
          start_date: d?.start_date,
          end_date: d?.end_date,
          designation: d?.designation,
          is_current_company: d?.is_current_company ? 1 : 0,
        };
      });

    setAllExperienceData(allDataArry);
  }, [experienceReduxValues]);

  return (
    <>
      {isLoading && <Loader />}
      {/* {experienceDetails === null || experienceDetails === undefined ? <>
        <ExperienceEdit
          values={values}
          handleExperienceRecordSave={handleExperienceRecordSave}
        />
      </> : <> */}
      {pathName === navPaths.PROFESSIONAL_EXPERIENCE_MAIN && (
        <ExperienceList data={experienceReduxValues} />
      )}

      {pathName.includes(navPaths.PROFESSIONAL_EXPERIENCE_VIEW) && (
        <ExperienceView data={filteredExperienceData} />
      )}

      {(pathName === navPaths.PROFESSIONAL_EXPERIENCE_ADD ||
        pathName.includes(navPaths.PROFESSIONAL_EXPERIENCE_EDIT)) && (
          <ExperienceEdit
            values={values}
            handleExperienceRecordSave={handleExperienceRecordSave}
          />
        )}
      {/* </>} */}
      {pathName === navPaths.PROFESSIONAL_EXPERIENCE_RECORD && (
        <ExperienceSaveData
          data={experienceSavedArray}
          handleExperienceSubmit={handleExperienceSubmit}
        />
      )}
    </>
  );
};

export default Experience;
