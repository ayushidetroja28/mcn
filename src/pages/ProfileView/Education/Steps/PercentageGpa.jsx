import { Field } from "formik";
import React, { useEffect, useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { Input, Select, SliderComponent } from "../../../../components";

const PercentageGpa = (props) => {
  const { values, handleChange, errors, isError, touched, setFieldValue, index } = props;
  const [cgpaScale, setCGPAScale] = useState();
  const radios = [
    {
      _id: "Percentage",
      optValue: "Percentage",
      name: "Percentage",
    },
    {
      _id: "GPA",
      optValue: "GPA",
      name: "CGPA",
    },
    {
      _id: "Not Applicable",
      optValue: "Not Applicable",
      name: "Not Applicable",
    },
  ];
  const radios2 = [
    {
      _id: "Out of 10",
      optValue: "Out of 10",
      name: "Out of 10",
    },
    {
      _id: "Out of 4",
      optValue: "Out of 4",
      name: "Out of 4",
    },
    {
      _id: "Out of 5",
      optValue: "Out of 5",
      name: "Out of 5",
    },
  ];

  useEffect(() => {
    if (values?.education?.[index]?.scale === "Out of 10") {
      setCGPAScale(10);
      values.education[index].cgpa = "";
    } else if (values?.education?.[index]?.scale === "Out of 5") {
      setCGPAScale(5);
      values.education[index].cgpa = "";
    } else if (values?.education?.[index]?.scale === "Out of 4") {
      setCGPAScale(4);
      values.education[index].cgpa = "";
    }
  }, [values?.education?.[index]?.scale])
  useEffect(() => {
    if (values?.education?.[index]?.cgpa < 0) {
      values.education[index].cgpa = "";
    }
    if (values?.education?.[index]?.scale === "Out of 10" && values?.education?.[index]?.cgpa > 10) {
      values.education[index].cgpa = "";
    } else if (values?.education?.[index]?.scale === "Out of 5" && values?.education?.[index]?.cgpa > 5) {
      values.education[index].cgpa = "";
    } else if (values?.education?.[index]?.scale === "Out of 4" && values?.education?.[index]?.cgpa > 4) {
      values.education[index].cgpa = "";
    }
  }, [values?.education?.[index]?.cgpa])

  useEffect(() => {
    if (values?.education?.[index]?.percentage < 0 || values?.education?.[index]?.percentage > 100) {
      values.education[index].percentage = "";
    }
  }, [values?.education?.[index]?.percentage])

  return (
    <>
      <div className=" d-flex flex-column justify-content-center align-items-center">

        <Select
          name={`education[${index}].result_type`}
          label="Academic Performance"
          value={values?.education?.[index]?.result_type}
          options={radios}
          onChange={handleChange}
          {...props}
        />

        {values?.education?.[index]?.result_type === "Percentage" && (
          <Input
            onChange={handleChange}
            value={values?.education?.[index]?.percentage}
            name={`education[${index}].percentage`}
            min={0}
            max={100}
            label="Percentage"
            id={`profile_education_per`}
            type="number"
            {...props}
          />
        )}

        {values?.education?.[index]?.result_type === "CGPA" && (
          <>
            <Input
              value={values?.education?.[index]?.cgpa}
              name={`education[${index}].cgpa`}
              onChange={handleChange}
              min={0.0}
              max={cgpaScale}
              label="CGPA"
              id={`profile_education_gpa`}
              type="number"
              {...props}
            />
            <Select
              name={`education[${index}].scale`}
              label="CGPA Scale"
              value={values?.education?.[index]?.scale}
              options={radios2}
              onChange={handleChange}
              {...props}
            />
          </>
        )}
      </div>

    </>
  );
};

export default PercentageGpa;
