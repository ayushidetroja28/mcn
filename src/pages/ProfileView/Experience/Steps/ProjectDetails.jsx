import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import { Select } from "../../../../components";
import { Input } from "../../../../components";
import InputTextArea from "../../../../components/From/InputTextArea";

const ProjectDetails = (props) => {
  const { values, handleChange, index } = props;

  return (
    <div className="d-flex flex-column justify-content-center align-items-center">
      <Input
        control="input"
        type="text"
        name={`experience[${index}].domain`}
        label="Industry/Domain"
        value={values?.experience?.[index]?.domain}
        onChange={handleChange}
        {...props}
      />
      <InputTextArea
        control="input"
        type="textarea"
        name={`experience[${index}].project_description`}
        label="Project Description"
        value={values?.experience?.[index]?.project_description}
        onChange={handleChange}
        {...props}
      />
      <InputTextArea
        control="input"
        type="textarea"
        name={`experience[${index}].responsibilities`}
        label="Responsibilities"
        value={values?.experience?.[index]?.responsibilities}
        onChange={handleChange}
        {...props}
      />
      <Input
        control="input"
        type="text"
        name={`experience[${index}].skills`}
        label="Technologies/Tools Used"
        value={values?.experience?.[index]?.skills}
        onChange={handleChange}
        {...props}
      />
      <Input
        control="input"
        type="text"
        name={`experience[${index}].awards`}
        label="Achievements"
        value={values?.experience?.[index]?.awards}
        onChange={handleChange}
        {...props}
      />
    </div>
  );
};

export default ProjectDetails;
