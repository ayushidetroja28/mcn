import React from "react";
import { Col, Row } from "react-bootstrap";
import { Input } from "../../../../components";

const BankDetails = (props) => {
  const { values, handleChange, isError } = props;

  return (
    <div className="py-4">
      <Row>
        <Col sm='12' md='6'>
          <Input
            control="input"
            type="text"
            name="bank_name"
            label="Bank Name*"
            value={values.bank_name}
            onChange={handleChange}
            {...props}
          />
        </Col>
        <Col sm='12' md='6'>
          <Input
            control="input"
            type="text"
            name="bank_number"
            label="Bank Number*"
            value={values.bank_number}
            onChange={handleChange}
            {...props}
          />
        </Col>
        <Col sm='12' md='6'>
          <Input
            control="input"
            type="text"
            name="bank_branch"
            label="Bank branch*"
            value={values.bank_branch}
            onChange={handleChange}
            {...props}
          />
        </Col>
        <Col sm='12' md='6'>
          <Input
            control="input"
            type="text"
            name="bank_ifsc_code"
            label="IFSC code*"
            value={values.bank_ifsc_code}
            onChange={handleChange}
            {...props}
          />
        </Col>
      </Row>


    </div>
  );
};

export default BankDetails;
