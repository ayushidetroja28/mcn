import React from "react";
import { Row } from "react-bootstrap";
import { RadioToggle } from "../../../../components";

const PatentStatus = (props) => {
  const { values, handleChange, isError } = props;
  const rolesList = [
    {
      label: "Approved",
      value: "APPROVED",
    },
    {
      label: "Rejected",
      value: "REJECTED",
    },
    {
      label: "Under Review",
      value: "UNDER_REVIEW",
    },
  ];

  return (
    <Row>
      <RadioToggle
        data={rolesList}
        name="status"
        value={values.status}
        isError={isError("status")}
      />
    </Row>
  );
};

export default PatentStatus;
