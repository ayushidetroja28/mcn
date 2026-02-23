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
import { postPersonalInfo } from "../../services/slices/personalInfoSlice";
import leftArrow from "../../assets/images/survey/left-arrow-blue.png";
import "./recommendedJobs.css";
import { setRoleAndOfficeTiming } from "../../services/slices/jobSlice";
import { useSelector } from "react-redux";

export default function CurrentJobType1() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { job_type, role } = useSelector((state) => state.job);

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

  const [options, setOptions] = useState(["Full Time", "Part Time", "Remote"]);
  const [optionsTwo, setOptionsTwo] = useState([
    "Customer Facing",
    "Operations",
    "Development",
    "Other",
  ]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [selectedOptionTwo, setSelectedOptionTwo] = useState(null);

  useEffect(() => {
    if (job_type) {
      setSelectedOption(getSelectedOption(options, job_type));
    }
    if (role) {
      setSelectedOptionTwo(getSelectedOption(optionsTwo, role));
    }
  }, [job_type, role]);

  return (
    <div className="current-job-type-1-container">
      <div>
        <h1 className="text-tiny-semi-normal cep-career-goals-step-text">
          STEP 6/7
        </h1>
        <h1 className="header-1">Current Job Type</h1>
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
        <div className="cep-career-goals-lower-container">
          <h1 className="text-2a cep-career-goal-question">Your Role</h1>
          <div className="cep-choose-short-term-goal-option-container">
            {optionsTwo?.map((option, index) => {
              return (
                <AnswerBlock
                  key={index}
                  index={index}
                  option={option}
                  onClick={(index) => setSelectedOptionTwo(index)}
                  selected={selectedOptionTwo === index}
                />
              );
            })}
          </div>
        </div>
      </div>
      <div className="cep-career-goals-button-container">
        <div className="question-container-footer">
          <div className="question-next-button-container job-relocate-button-container">
            <ButtonSecondaryOutlined
              title="back"
              backgroundColor="blue-blue"
              backImage={leftArrow}
              onClick={() => navigate("/jobs_overview/reason_for_change")}
            />
            <ButtonSecondary
              title="next"
              disabled={
                selectedOption === null || selectedOptionTwo === null
                  ? true
                  : false
              }
              backgroundColor="blue-blue"
              frontImage={rightArrow}
              onClick={() => {
                dispatch(
                  setRoleAndOfficeTiming({
                    job_type: options[selectedOption]
                      .toLowerCase()
                      .split(" ")
                      .join("_"),
                    role: optionsTwo[selectedOptionTwo]
                      .toLowerCase()
                      .split(" ")
                      .join("_"),
                  })
                );
                navigate("/jobs_overview/job_type_2");
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
