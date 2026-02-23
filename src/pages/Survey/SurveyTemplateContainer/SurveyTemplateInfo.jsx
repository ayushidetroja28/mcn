import "../MySurveys/MySurveys.css";
// import { api } from "../../../axiosCommon";
// import { apiUrl } from "../../../constants/apiUrl";
import * as Icon from "react-feather";
import TakeSurveyWrapper from "../../../components/TakeSurveyWrapper/TakeSurveyWrapper";
import { ButtonComponent, Loader } from "../../../components";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { createSurvey, getSurveyTemplateInfo } from "../../../services/slices/surveySlice";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function SurveyTemplateInfo() {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();

  const { loading, surveyTemplateInfoData } = useSelector((store) => store.survey);

  useEffect(() => {
    if (id) {
      dispatch(getSurveyTemplateInfo({ id }));
    }
  }, [id])

  const onClick = () => {

  }

  function setSurveyContext() {

    let user_id = localStorage.getItem("user_id");
    dispatch(createSurvey({
      survey_name: surveyTemplateInfoData?.survey_name,
      survey_description: surveyTemplateInfoData?.survey_description,
      survey_creator_id: user_id,
      survey_form: surveyTemplateInfoData?.survey_form,
    })).then((res) => {
      if (res?.data?.status === 200) {
        navigate("/survey/create_surveys/" + res?.data?.id);
      }
    })


  }

  return (
    <div className="home-container">
      {loading && <Loader />}
      <div className="home-header-container">
        <div className="home-header-container">
          <h1 className="home-header header-1">
            Template name: Details
          </h1>
        </div>
      </div>
      <div className="home-survey-container">
        {surveyTemplateInfoData?.survey_form?.map((item, index) => (
          <>
            <TakeSurveyWrapper
              activeQuestion={item}
              question={index}
              onClick={onClick}
              isDisplayBox={false}
            // onChange={handleChange}
            // showTip={showTip}
            // setShowTip={setShowTip}
            />
            <hr />
          </>
        ))}
      </div>

      <div className="survey-bottom">
        <div className="fixed-bottom">
          <div className="py-3 px-5">
            <hr className="w-100 my-4" />
            <div className="d-flex justify-content-between send-request-btn">
              <div className="exp-step-form-button">
                <ButtonComponent
                  id={`temp_survey_back_btn`}
                  name="BACK"
                  onClick={() => navigate("/survey/templates")}
                  variant="outline-primary"
                  iconBack={<Icon.ArrowLeft className="ficon me-2" size={16} />}
                />

                <ButtonComponent
                  // disabled={!surveyTemplateInfoData}
                  className={`rounded-1 px-3 py-2 enable`}
                  id={`temp_survey_next_btn`}
                  name={"USE THIS TEMPLATE"}
                  iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
                  onClick={() => {
                    setSurveyContext();
                  }}
                />

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
