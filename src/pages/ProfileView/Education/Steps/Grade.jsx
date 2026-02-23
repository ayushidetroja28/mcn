import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import { FaCheckCircle } from "react-icons/fa";
import { RadioToggle, Select } from "../../../../components";
import { ErrorMessage, Field } from "formik";
import { ErrorDisplay } from "../../../../components/From/TextError";
import { AskFeedbackGirl } from "../../../../assets";

const Grade = (props) => {
  const { values, handleChange, errors, isError, touched, setFieldValue, index } = props;

  const radios = [
    {
      _id: "Distinction",
      optValue: "Distinction",
      name: "Distinction",
    },
    {
      _id: "First Class",
      optValue: "First Class",
      name: "First Class",
    },
    {
      _id: "Second Class",
      optValue: "Second Class",
      name: "Second Class",
    },
    {
      _id: "Pass Class",
      optValue: "Pass Class",
      name: "Pass Class",
    },
  ];

  return (
    <>
      <div className="d-flex justify-content-center align-items-center">
        <Select
          name={`education[${index}].grade`}
          label="Division/Class*"
          value={values?.education?.[index]?.grade}
          options={radios}
          onChange={handleChange}
          {...props}
        />
      </div>

    </>
  );
};

export default Grade;
