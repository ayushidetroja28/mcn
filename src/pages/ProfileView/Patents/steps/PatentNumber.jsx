import React from "react";
import { Row } from "react-bootstrap";
import { Col } from "reactstrap";
import { Input } from "../../../../components";

const PatentNumber = (props) => {
  const { values, handleChange, isError } = props;

  return (
    <Row className="award-type-div">
      <Row className="mt-3">
        <Col sm='12' md='6'>
          <Input
            control="input"
            type="number"
            name="patent_no"
            label="Patent Number*"
            value={values.patent_no}
            onChange={handleChange}
            {...props}
          />
        </Col>
        <Col sm='12' md='6'>
          <Input
            control="input"
            type="text"
            name="assignee"
            label="Assignee*"
            value={values.assignee}
            onChange={handleChange}
            {...props}
          />
        </Col>
      </Row>

    </Row>
  );
};

export default PatentNumber;
