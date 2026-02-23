import { useState } from "react";
import AnswerBlock from "../../components/AnswerBlock/AnswerBlock";
import rightArrow from "../../assets/images/survey/right-arrow.png";
import "../CEP/CEPCareerGoals/CEPCareerGoals.scss";
import { ButtonSecondary } from "../../components/Buttons/Buttons";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { postPersonalInfo } from "../../services/slices/personalInfoSlice";
import "./recommendedJobs.css";
import { setJobChange } from "../../services/slices/jobSlice";

export default function JobChange() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { open_to_job_change } = useSelector((state) => state.job);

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
    "Starting to look",
    "Actively Interviewing",
    "Open to Offers",
    "Closed to Offers",
  ]);
  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => {
    if (open_to_job_change) {
      setSelectedOption(getSelectedOption(options, open_to_job_change));
    }
  }, [open_to_job_change]);

  return (
    <div className="recommended-jobs-container recommended-job-change-container">
      <div>
        <h1 className="text-tiny-semi-normal cep-career-goals-step-text">
          STEP 1/7
        </h1>
        <h1 className="header-1">Open to job change?</h1>
        <div className="cep-career-goals-lower-container">
          <h1 className="text-2a cep-career-goal-question">
            Choose your answer
          </h1>
          <div className="cep-choose-short-term-goal-option-container">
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
        </div>
      </div>
      <div className="cep-career-goals-button-container">
        <div className="question-container-footer">
          <div className="question-next-button-container">
            <ButtonSecondary
              title="next"
              disabled={selectedOption !== null ? false : true}
              backgroundColor="blue-blue"
              frontImage={rightArrow}
              onClick={() => {
                dispatch(
                  setJobChange(
                    options[selectedOption].split(" ").join("_").toLowerCase()
                  )
                ).then(() => {
                  navigate("/jobs_overview/relocate");
                });
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
