import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  Input
} from "../../../../components";
import DatepickerComponent from "../../../../components/From/DatePicker";

const PatentIssue = (props) => {
  const { values, handleChange, isError } = props;

  return (
    <Row className="award-type-div">

      <Row className="mt-5">
        <Col sm='12' md='6'>
          <Input
            control="input"
            type="text"
            name="issued_by"
            label="Issued By*"
            value={values.issued_by}
            onChange={handleChange}
            {...props}
          />
        </Col>
        <Col sm='12' md='6'>
          <DatepickerComponent
            id={`profile_patent_validity`}
            name="validity"
            label="Validity*"
            minDate={new Date()}
            dateFormat="dd MMM yyyy"
            {...props}
          />
        </Col>
      </Row>
    </Row>
  );
};

export default PatentIssue;
