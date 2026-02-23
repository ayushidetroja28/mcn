import React, { useEffect, useState } from "react";
import {
  FaThumbsUp,
  FaUserCircle,
  FaCheckCircle,
  FaLongArrowAltRight,
} from "react-icons/fa";
import settings from "../../../assets/images/icons/settings.png";
import chef from "../../../assets/images/icons/chef.png";
import { ButtonComponent } from "../../../components";
import ToggleButton from "react-bootstrap/ToggleButton";
import { HiOutlineArrowLongRight } from "react-icons/hi";
import TestLayout from "../../../components/TestLayout";
import ScheduleTestStepForm from "./ScheduleTestStepForm";

const TypeOfTest = ({ step, nextStep }) => {
  const [radioValue, setRadioValue] = useState("");

  const radios = [
    {
      name: "SKILL BASED TEST",
      icon: <img src={settings} />,
      value: "skilBasedmentorsession",
    },
    {
      name: "RECOMMENDED TEST",
      icon: <img src={chef} />,
      value: "recommendedMentorsession",
    },
  ];

  return (
    <TestLayout>
      <div className="type-challenge-div">
        <div className="step-count" id='steps'>step 1/2</div>
        <h4 className="step-name" id='step_header'>Hey,pick the type of challenge for today</h4>
        <div className="d-flex" style={{ minHeight: "300px" }}>
          {radios.map((radio, idx) => (
            <div className="text-icon" key={idx}>
              <ToggleButton
                id={`radio-${idx}`}
                type="radio"
                variant="outline-primary"
                name="radio"
                value={radio.value}
                checked={radioValue === radio.value}
                onChange={(e) => {
                  setRadioValue(e.currentTarget.value);
                }}
              >
                {radio.value === radioValue && (
                  <FaCheckCircle className="radio-check" />
                )}
                {radio.icon}
                <p id={`p_${radio.name}`}> {radio.name}</p>
              </ToggleButton>
            </div>
          ))}
        </div>

        <div className="step-form-button">
          <hr />

          <ButtonComponent
            id='btn_next'
            type="submit"
            name={"NEXT"}
            icon={<FaLongArrowAltRight />}
            size="md"
            onClick={nextStep}
            variant={radioValue === "" ? "secondary" : "primary"}
            disabled={radioValue === ""}
          />
        </div>
      </div>
      <div className="step-form-div">
        <ScheduleTestStepForm step={step} nextStep={nextStep} />
      </div>
    </TestLayout>
  );
};

export default TypeOfTest;
