import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { awardsValues } from "../../../constants/InitialValues";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";
import AwardsEdit from "./AwardsEdit";
import AwardsView from "./AwardsView";

import AwardsList from "./AwardsList";
import AwardsSaveData from "./AwardsSaveData";

import { apiUserProfile } from "../../../axiosCommon";
import { ButtonComponent, Loader } from "../../../components";
import { apiUrl } from "../../../constants/apiUrl";
import { navPaths } from "../../../constants/paths";
import TokenCreditModal from "../../../components/TokenCreditModal";
import { getCandidateProfileAPI, getCandidateRankCardAPI } from "../../../services/slices/authSlice";
import "./Awards.styles.scss";
import { getTokenTransactionsApi } from "../../../services/slices/tokenSlice";
import { toast } from "react-toastify";
const { v4: uuidv4 } = require('uuid');

const Awards = () => {

  const [tokenModal, setTokenModal] = useState(false);
  const [creditedToken, setCreditedToken] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [values, setValues] = useState(awardsValues);
  const [awardsReduxValues, setAwardsReduxValues] = useState([]);
  const [allAwardsData, setAllAwardsData] = useState([]);
  const [awardsSavedArray, setAwardsSavedArray] = useState([]);
  const [filteredAwardsData, setFilteredAwardsData] = useState([]);
  let { id: idparams } = useParams();

  const { response } = useSelector((state) => state?.personalInfo?.data);
  const awardsDetails = response?.achievements?.awards;

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const pathName = location?.pathname;

  const loadValues = () => {
    const editValues = { ...values };
    if (pathName.includes(navPaths.AWARDS_EDIT)) {
      const data = filteredAwardsData;
      editValues.award_id = data?.award_id || uuidv4();
      editValues.award_add_type = data?.award_add_type;
      editValues.certificate = data?.certificate;
      editValues.award_name = data?.award_name;
      editValues.received_on = data?.received_on;
      editValues.zip_code = data?.zip_code;
      editValues.city = data?.city;
      editValues.country = data?.country;
      editValues.trophies = data?.trophies;
      setValues(editValues);
    } else {
      awardsValues.award_id = uuidv4();
      setValues(awardsValues);
    }
  };

  const handleAwardsRecordSave = (values, isLastStep, step) => {
    let dataArr = [];
    if (pathName.includes(navPaths.AWARDS_EDIT)) {
      const data = allAwardsData?.filter((d) => d.id !== Number(idparams));
      dataArr = data;
    } else {
      dataArr = allAwardsData;
    }
    const newArray = dataArr ? [...dataArr] : [];
    const savedArray = [...awardsSavedArray];

    const data = {
      id: values.id,
      award_id: values?.award_id || uuidv4(),
      award_add_type: values.award_add_type,
      certificate: values.certificate,
      award_name: values.award_name,
      received_on: values.received_on,
      city: values.city,
      country: values.country,
      zip_code: values.zip_code,
      trophies: values.trophies,
    };

    if (step === 0) {
      newArray.push(data);
      savedArray.push(data);
    } else {
      let index = newArray.findIndex((item) => item?.award_id === values?.award_id);
      if (index !== -1) {
        newArray[index] = data;
        savedArray[index] = data;
      }
    }

    setAllAwardsData(newArray);
    if (!isLastStep) {
      handleAwardsSubmitSteps(newArray);
    } else {
      setAwardsSavedArray(savedArray);
    }

    setTimeout(() => {
      isLastStep && navigate(navPaths.AWARDS_RECORD);
    }, [500]);
  };

  const handleAwardsSubmitSteps = async (newArray) => {
    const dataArr = newArray.map(({ id, ...rest }) => ({
      ...rest,
    }));
    const patentsData =
      response?.achievements?.patents &&
      JSON.parse(response?.achievements?.patents || [])?.map((obj, index) => ({
        ...obj,
        id: index + 1,
      }));
    const payload = {
      achievements: {
        awards: dataArr,
        patents: response?.achievements?.patents ? patentsData : null,
      },
    };
    try {
      const res = await apiUserProfile.post(apiUrl.USER_PROFILE, payload);
      const data = res.data;

      if (data.statusCode === 200) {
        setIsLoading(false);
        dispatch(getCandidateProfileAPI({
          "candidate_ids": [
            Number(localStorage.getItem("user_id"))
          ]
        }));
        // if (data?.response?.token?.status === 200) {
        //   setCreditedToken(data?.response?.token?.tokens_credited)
        //   setTokenModal(true);
        // }
      } else {
        // toast.error('Something went wrong!')
        setIsLoading(false);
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
  const handleAwardsSubmit = async () => {
    const dataArr = allAwardsData.map(({ id, ...rest }) => ({
      ...rest,
    }));
    const patentsData =
      response?.achievements?.patents &&
      JSON.parse(response?.achievements?.patents || [])?.map((obj, index) => ({
        ...obj,
        id: index + 1,
      }));
    const payload = {
      achievements: {
        awards: dataArr,
        patents: response?.achievements?.patents ? patentsData : null,
      },
    };
    try {
      const res = await apiUserProfile.post(apiUrl.USER_PROFILE, payload);
      const data = res.data;

      if (data.statusCode === 200) {
        setIsLoading(false);
        setAwardsSavedArray([]);
        if (data?.response?.token?.status === 200) {
          setCreditedToken(data?.response?.token?.tokens_credited)
          setTokenModal(true);
        } else {
          dispatch(postPersonalInfo());
          dispatch(getCandidateRankCardAPI());
          navigate("/profileview/patents");
        }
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
        }
        window.location = `/signin`;

      }
    }

  };

  useEffect(() => {
    const updatedData =
      awardsDetails &&
      JSON.parse(awardsDetails)?.map((obj, index) => ({
        ...obj,
        id: index + 1,
      }));
    setAwardsReduxValues(updatedData);
    (awardsDetails === null || awardsDetails === undefined || awardsDetails === '[]') &&
      navigate(navPaths.AWARDS_ADD);
  }, [awardsDetails]);

  useEffect(() => {
    const data = awardsReduxValues?.find((d) => d.id === Number(idparams));
    setFilteredAwardsData(data);
  }, [pathName, awardsReduxValues]);

  useEffect(() => {
    loadValues();
  }, [filteredAwardsData]);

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
      awardsReduxValues &&
      awardsReduxValues?.map((d) => {
        return {
          id: d?.id,
          award_id: d?.award_id || uuidv4(),
          award_add_type: d?.award_add_type,
          certificate: d?.certificate,
          award_name: d?.award_name,
          received_on: d?.received_on,
          zip_code: d?.zip_code,
          city: d?.city,
          country: d?.country,
          trophies: d?.trophies,
        };
      });

    setAllAwardsData(allDataArry);
  }, [awardsReduxValues]);

  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 500);
  }, [])

  return (
    <>
      {tokenModal && <TokenCreditModal modal={tokenModal} setModal={setTokenModal} token={creditedToken} message="by adding awards." path="/profileview/patents" />}
      {isLoading && <Loader />}
      {(pathName === navPaths.AWARDS_MAIN && awardsDetails !== null) ? (
        <AwardsList data={awardsReduxValues} />
      ) : pathName === navPaths.AWARDS_MAIN && awardsDetails === null ? (
        <AwardsEdit
          values={values}
          handleAwardsRecordSave={handleAwardsRecordSave}
        />
      ) : <></>}

      {pathName.includes(navPaths.AWARDS_VIEW) && (
        <AwardsView data={filteredAwardsData} />
      )}

      {(pathName === navPaths.AWARDS_ADD ||
        pathName.includes(navPaths.AWARDS_EDIT)) && (
          <AwardsEdit
            values={values}
            handleAwardsRecordSave={handleAwardsRecordSave}
          />
        )}

      {pathName === navPaths.AWARDS_RECORD && (
        <AwardsSaveData
          data={awardsSavedArray ? awardsSavedArray : []}
          handleAwardsSubmit={handleAwardsSubmit}
        />
      )}

    </>
  );
};

export default Awards;
