import React from "react";
import { Col, Row } from "react-bootstrap";
import "react-datepicker/dist/react-datepicker.css";
import { Input } from "../../../../components";

const RequiredTokenPer = (props) => {
  const { values, handleChange, errors, isError, touched } = props;


  return (
    <div className="py-4">
      <Row>
        <Col sm='12' md='6' >
          <Input
            control="input"
            type="number"
            name="token_30min"
            label="Token for 30min*"
            value={values.token_30min}
            onChange={handleChange}
            {...props}
          />
        </Col>
        <Col sm='12' md='6' >
          <Input
            control="input"
            type="number"
            name="token_45min"
            label="Token for 45min*"
            value={values.token_45min}
            onChange={handleChange}
            {...props}
          />
        </Col>
        <Col sm='12' md='6' >
          <Input
            control="input"
            type="number"
            name="token_60min"
            label="Token for 1hour*"
            value={values.token_60min}
            onChange={handleChange}
            {...props}
          />
        </Col>
        <Col sm='12' md='6' >
          <Input
            control="input"
            type="number"
            name="token_60min_more"
            label="Token for 1+hour*"
            value={values.token_60min_more}
            onChange={handleChange}
            {...props}
          />
        </Col>
        <Col sm='12' md='6' >
          <Input
            control="input"
            type="number"
            name="token_per_rate"
            label="Per token rate*"
            value={values.token_per_rate}
            onChange={handleChange}
            {...props}
          />
        </Col>
      </Row>


    </div>
  );
};

export default RequiredTokenPer;
