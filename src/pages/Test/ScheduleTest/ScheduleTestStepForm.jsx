import React from "react";
import TypeOfTest from "./TypeOfTest";
import ChooseTestSkill from "./ChooseTestSkill";

const ScheduleTestStepForm = ({ step, nextStep }) => {
  switch (step) {
    case 1:
      return <TypeOfTest nextStep={nextStep} />;
    case 2:
      return <ChooseTestSkill step={step} nextStep={nextStep} />;
  }
};

export default ScheduleTestStepForm;
