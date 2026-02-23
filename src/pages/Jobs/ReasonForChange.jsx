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
import { setReasonForChange } from "../../services/slices/jobSlice";
import { useSelector } from "react-redux";

export default function ReasonForChange() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { reason_for_change } = useSelector((state) => state.job);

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
    "Personal Problems",
    "Growth Prospects",
    "Bad Management",
    "Toxic Workplace",
    "Excessive work",
    "Financial Growth",
    "Inadequate Benefits",
    "Relocate",
    "Contract Expiry",
    "Other Reason",
  ]);
  const [selectedOption, setSelectedOption] = useState([]);

  const handleClick = (index) => {
    setSelectedOption((p) => {
      let tmp = [...p];
      if (tmp.includes(index)) {
        let tmp_arr = tmp.filter((data) => data !== index);
        return tmp_arr;
      } else {
        tmp.push(index);
        return tmp;
      }
    });
  };

  const createSelectedOption = (options, reason_for_change) => {
    let i = [];
    let opt1 = [];
    options.forEach((opt) => {
      opt1.push(opt.toLowerCase());
    });
    reason_for_change.forEach((opt, index) => {
      if (opt1.includes(opt.split("_").join(" "))) {
        i.push(opt1.indexOf(opt.split("_").join(" ")));
      }
    });
    return i;
  };

  useEffect(() => {
    if (reason_for_change) {
      setSelectedOption(createSelectedOption(options, reason_for_change));
    }
  }, [reason_for_change]);

  const createOptions = (selected) => {
    let arr = [];
    selected.forEach((select) => {
      arr.push(options[select].toLowerCase().split(" ").join("_"));
    });
    return arr;
  };

  return (
    <div className="reason-for-change-container">
      <div className="recommended-jobs-container recommended-job-change-container">
        <div>
          <h1 className="text-tiny-semi-normal cep-career-goals-step-text">
            STEP 5/7
          </h1>
          <h1 className="header-1">Reason for change</h1>
          <div className="cep-career-goals-lower-container">
            <h1 className="text-2a cep-career-goal-question">
              You can choose multiple options
            </h1>
            <div className="cep-choose-short-term-goal-option-container reason-for-change-choose-option-container">
              {options?.map((option, index) => {
                return (
                  <AnswerBlock
                    key={index}
                    index={index}
                    option={option}
                    selected={selectedOption?.includes(index)}
                    onClick={(index) => handleClick(index)}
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
                onClick={() => navigate("/jobs_overview/ctc")}
              />
              <ButtonSecondary
                title="next"
                disabled={selectedOption.length === 0 ? true : false}
                backgroundColor="blue-blue"
                frontImage={rightArrow}
                onClick={() => {
                  dispatch(
                    setReasonForChange(createOptions(selectedOption))
                  ).then(() => {
                    navigate("/jobs_overview/job_type_1");
                  });
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
