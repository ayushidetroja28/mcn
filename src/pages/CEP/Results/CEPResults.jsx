import { useSelector } from "react-redux";
import percent from "../../../assets/images/survey/sale@3x.png";
import terrible from "../../../assets/images/survey/terrible-fotor-bg-remover-2023061511734.png";
import bad from "../../../assets/images/survey/bad-fotor-bg-remover-2023061511440.png";
import okay from "../../../assets/images/survey/okay-fotor-bg-remover-2023061511722.png";
import good from "../../../assets/images/survey/good-fotor-bg-remover-2023061511658.png";
import great from "../../../assets/images/survey/great-fotor-bg-remover-2023061511710.png";
import "../TestGeneration/TestGeneration.css";
import "./CEPResults.css";
import { ButtonPrimary } from "../../../components/Buttons/Buttons";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCEPActions, setCEPPlanId } from "../../../services/slices/cepSlice";
import { useDispatch } from "react-redux";
import { getTestResults } from "../../../services/slices/testSlice";
import { Loader } from "../../../components";

export default function CEPResults() {
  const { profile } = useSelector((state) => state.survey);
  const { testResult } = useSelector((state) => state.test);
  const { cep_plan_id } = useSelector((state) => state.cep);
  const [disabled, setDisable] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loader, setLoader] = useState(true);

  function getEmoji(review) {
    if (review === "Poor") return terrible;
    if (review === "Below Average") return bad;
    if (review === "Average") return okay;
    if (review === "Good") return good;
    if (review === "Excellent") return great;
    return terrible;
  }

  useEffect(() => {
    dispatch(getCEPActions()).then((response) => {
      let status = response.data.response;
      dispatch(setCEPPlanId(status?.cep_plan_id));
      if (status.test_instance_id) {
        dispatch(getTestResults({ id: status.test_instance_id })).then((res) => {
          setLoader(false);
        })
      } else {
        setLoader(false);
      }
      if (status.interview_instance_id) {
        setDisable(true);
      } else {
        setDisable(false);
      }
    })
  }, [])

  return (
    <div className="cep-results-container">
      {loader && <Loader />}
      <h1 className="header-1">Hi {profile?.first_name},</h1>
      <div className="test-generation-take-test-card">
        <div className="cep-results-header-container">
          <h1 className="title-1 cep-results-header">
            Thanks for completing the Test!
          </h1>
        </div>

        {!loader && (testResult?.result ? <div className="cep-results-lower-container">
          <div className="cep-results-score-container">
            <div className="cep-results-percent-image-container">
              <img
                src={percent}
                alt="percent"
                className="cep-results-percent-image"
              />
            </div>
            <div className="cep-results-percent-text-container">
              <h1 className="placeholder-1 cep-results-percent-text">
                Your Score is:
              </h1>
              <h1 className="btn-text-1 cep-results-marks-obtained-text">
                {testResult?.marksObtained}
              </h1>
            </div>
          </div>
          {/*  */}
          <div className="cep-results-rating-container">
            <div className="cep-results-result-image-container">
              <img
                src={getEmoji(testResult?.review_and_rating?.review || testResult?.review?.review)}
                alt="emoji"
                className="cep-results-emoji-image"
              />
            </div>
            <div className="cep-results-percent-text-container">
              <h1 className="placeholder-1 cep-results-percent-text">
                Rating:
              </h1>
              <h1 className="btn-text-1 cep-results-marks-obtained-text">
                {testResult?.review_and_rating?.review || testResult?.review?.review}
              </h1>
              {/* <h1 className="placeholder-1  cep-results-marks-obtained-text-2">
                Congratulations! You are really good in Visual Design
              </h1> */}
            </div>
          </div>
        </div> : <div className="cep-results-lower-container">
          <div className="cep-results-score-container">
            {/* <div className="cep-results-percent-image-container">
              <img
                src={percent}
                alt="percent"
                className="cep-results-percent-image"
              />
            </div> */}
            <div className="cep-results-percent-text-container">
              <h1 className="placeholder-1 cep-results-percent-text">
                We're still assessing the test. Check back soon for updates. We appreciate your patience.
              </h1>

            </div>
          </div>
        </div>)}

        <div className="cep-results-view-details-container">
          <ButtonPrimary
            disabled={!testResult?.marksObtained}
            title="view details"
            backgroundColor="blue-blue"
            onClick={() => navigate("/cep_detailed_results")}
          />
          <ButtonPrimary
            disabled={disabled || !testResult?.marksObtained}
            // disabled={disabled}
            title="schedule interview session"
            backgroundColor="blue-blue"
            onClick={() => navigate("/schedule")}
          />
        </div>
      </div>
    </div>
  );
}
