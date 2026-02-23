import React from "react";
import { Col, Row } from "react-bootstrap";
import { Input } from "../../../../components";
import InputTextArea from "../../../../components/From/InputTextArea";

const SubjectDescription = (props) => {
  const { values, handleChange } = props;
  return (
    <div className="interview-subject-div">
      <div className="py-2">
        <Row>
          <Col md="4">
            <Input
              control="input"
              type="text"
              name="subject"
              label={`${props?.data?.session_name} Subject*`}
              value={values.subject}
              onChange={handleChange}
              {...props}
            />
          </Col>
        </Row>
        <Row>
          <Col md="8">
            <InputTextArea
              control="input"
              type="textarea"
              name="description"
              label={`${props?.data?.session_name} Description*`}
              value={values.description}
              onChange={handleChange}
              {...props}
            />
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default SubjectDescription;
