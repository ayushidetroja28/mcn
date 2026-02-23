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
import {
  postJobProile,
  setOfficeTiming,
  setReasonForChange,
} from "../../services/slices/jobSlice";
import { useSelector } from "react-redux";
import { Loader } from "../../components";

export default function CurrentJobType2() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    open_to_job_change,
    ready_to_relocate,
    notice_period_profile,
    serving_notice_period,
    current_ctc,
    expected_ctc,
    reason_for_change,
    job_type,
    role,
    office_timing,
    travel_profile,
  } = useSelector((state) => state.job);

  const getSelectedOption = (options, selected) => {
    let i = 0;
    options.forEach((opt, index) => {
      if (opt.toLowerCase() === selected.split("_").join(" ")) {
        i = index;
      }
    });
    return i;
  };

  useEffect(() => {
    dispatch(postPersonalInfo());
  }, []);

  const [options, setOptions] = useState(["General Timing", "Shift Timing"]);
  const [optionsTwo, setOptionsTwo] = useState([
    "Less Travel",
    "Average",
    "Frequent",
  ]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [selectedOptionTwo, setSelectedOptionTwo] = useState(null);
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    if (office_timing) {
      setSelectedOption(getSelectedOption(options, office_timing));
    }
    if (travel_profile) {
      setSelectedOptionTwo(getSelectedOption(optionsTwo, travel_profile));
    }
  }, [office_timing, travel_profile]);

  return (
    <div className="current-job-type-2-container current-job-type-1-container">
      {loader && <Loader />}
      <div>
        <h1 className="text-tiny-semi-normal cep-career-goals-step-text">
          STEP 6/7
        </h1>
        <h1 className="header-1">Current Job Type</h1>
        <div className="cep-career-goals-lower-container">
          <h1 className="text-2a cep-career-goal-question">Office Timing</h1>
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
          <h1 className="text-2a cep-career-goal-question">Travel Profile</h1>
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
              onClick={() => {
                dispatch(
                  setOfficeTiming({
                    office_timing: options[selectedOption]
                      .toLowerCase()
                      .split(" ")
                      .join("_"),
                    travel_profile: optionsTwo[selectedOptionTwo]
                      .toLowerCase()
                      .split(" ")
                      .join("_"),
                  })
                ).then(() => {
                  navigate("/jobs_overview/job_type_1");
                });
              }}
            />
            <ButtonSecondary
              title="Done"
              disabled={
                selectedOption === null || selectedOptionTwo === null
                  ? true
                  : false
              }
              backgroundColor="blue-blue"
              onClick={() => {
                dispatch(
                  setOfficeTiming({
                    office_timing: options[selectedOption]
                      .toLowerCase()
                      .split(" ")
                      .join("_"),
                    travel_profile: optionsTwo[selectedOptionTwo]
                      .toLowerCase()
                      .split(" ")
                      .join("_"),
                  })
                )
                  .then(() => {
                    dispatch(
                      postJobProile({
                        job_profile: {
                          open_to_job_change,
                          ready_to_relocate,
                          notice_period_profile,
                          serving_notice_period,
                          current_ctc,
                          expected_ctc,
                          reason_for_change,
                          job_type,
                          role,
                          office_timing: options[selectedOption]
                            .toLowerCase()
                            .split(" ")
                            .join("_"),
                          travel_profile: optionsTwo[selectedOptionTwo]
                            .toLowerCase()
                            .split(" ")
                            .join("_"),
                        },
                      })
                    );
                  })
                  .then(() => {
                    navigate("/jobs_overview");
                  });
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
