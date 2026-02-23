import { useState } from "react";
import AnswerBlock from "../../components/AnswerBlock/AnswerBlock";
import rightArrow from "../../assets/images/survey/right-arrow.png";
import "../CEP/CEPCareerGoals/CEPCareerGoals.scss";
import {
  ButtonSecondary,
  ButtonSecondaryOutlined,
} from "../../components/Buttons/Buttons";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { postPersonalInfo } from "../../services/slices/personalInfoSlice";
import leftArrow from "../../assets/images/survey/left-arrow-blue.png";
import "./recommendedJobs.css";
import Form from "react-bootstrap/Form";
import { setNoticePeriod } from "../../services/slices/jobSlice";

export default function JobNoticePeriod() {
  const { notice_period_profile, serving_notice_period } = useSelector(
    (state) => state.job
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(postPersonalInfo());
  }, []);

  const getSelectedOption = (options, selected) => {
    let i = 0;
    options.forEach((opt, index) => {
      if (opt.toLowerCase() === selected.split("_").join(" ")) {
        i = index;
      }
    });
    return i;
  };

  const [options, setOptions] = useState([
    "Any",
    "< 15 Days",
    "1 Month",
    "2 Months",
    "3 Months",
    "4 Months",
    "5 Months",
    "> 5 Months",
  ]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (notice_period_profile) {
      setSelectedOption(getSelectedOption(options, notice_period_profile));
    }
    if (serving_notice_period) {
      setChecked(serving_notice_period);
    }
  }, [notice_period_profile, serving_notice_period]);

  return (
    <div className="job-notice-period-container">
      <div className="recommended-jobs-container recommended-job-change-container">
        <div>
          <h1 className="text-tiny-semi-normal cep-career-goals-step-text">
            STEP 3/7
          </h1>
          <h1 className="header-1">Notice Period</h1>
          <div className="cep-career-goals-lower-container">
            <h1 className="text-2a cep-career-goal-question">
              Choose your answer
            </h1>
            <div className="cep-choose-short-term-goal-option-container notice-period-choose-option-container">
              {options?.map((option, index) => {
                return (
                  <AnswerBlock
                    key={index}
                    index={index}
                    option={option}
                    onClick={(index) => setSelectedOption(index)}
                    selected={selectedOption === index}
                  />
                );
              })}
            </div>
            <Form.Check
              className="text-medium-bold"
              type={"checkbox"}
              id={`default-checkbox`}
              label={`Currently Serving Notice Period`}
              style={{ flex: "1" }}
              value={checked}
              onChange={(e) => setChecked(e.target.checked)}
            />
          </div>
        </div>
        <div className="cep-career-goals-button-container">
          <div className="question-container-footer">
            <div className="question-next-button-container job-relocate-button-container">
              <ButtonSecondaryOutlined
                title="back"
                backgroundColor="blue-blue"
                backImage={leftArrow}
                onClick={() => navigate("/jobs_overview/relocate")}
              />
              <ButtonSecondary
                title="next"
                disabled={selectedOption === null ? true : false}
                backgroundColor="blue-blue"
                frontImage={rightArrow}
                onClick={() => {
                  dispatch(
                    setNoticePeriod({
                      notice_period: options[selectedOption]
                        .split(" ")
                        .join("_")
                        .toLowerCase(),
                      serving_notice_period: checked,
                    })
                  );
                  navigate("/jobs_overview/ctc");
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
