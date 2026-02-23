import React, { useEffect, useState } from "react";
import ToggleButton from "react-bootstrap/ToggleButton";
import {
  FaCheckCircle
} from "react-icons/fa";
import chef from "../../../../assets/images/icons/chef.png";
import settings from "../../../../assets/images/icons/settings.png";

const TypeOfInterview = (props) => {
  const { values, setFieldValue } = props;
  const [radioValue, setRadioValue] = useState(values.interviewType);

  useEffect(() => {
    setFieldValue("interviewType", radioValue)
  }, [radioValue])

  const radios = [
    {
      name: `SKILL BASED ${props?.data?.session_name}`,
      icon: <img src={settings} />,
      value: "skilBasedInterview",
    },
    {
      name: `RECOMMENDED ${props?.data?.session_name}`,
      icon: <img src={chef} />,
      value: "recommendedInterview",
    },
  ];

  return (
    <div className="type-challenge-div">

      <div className="d-flex flex-wrap" style={{ minHeight: "300px" }}>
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
              <p> {radio.name}</p>
            </ToggleButton>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TypeOfInterview;
