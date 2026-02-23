import React from "react";
import { Col, Row } from "react-bootstrap";
import { Input } from "../../../../components";


const WorkExperience = (props) => {
  const { values, handleChange, isError } = props;

  return (
    <div className="py-4">
      <Row>
        <Col>
          <Input
            control="input"
            type="text"
            name="companyName"
            label="Company Name*"
            value={values.companyName}
            onChange={handleChange}
            {...props}
          />
        </Col>
        <Col>
          <Input
            control="input"
            type="text"
            name="designation"
            label="Designation*"
            value={values.designation}
            onChange={handleChange}
            {...props}
          />
        </Col>
      </Row>


    </div>
  );
};

export default WorkExperience;
