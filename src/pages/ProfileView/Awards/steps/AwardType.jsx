import React from "react";
import { Row } from "react-bootstrap";
import { RadioToggle, Spacer } from "../../../../components";
import { imageURL } from "../../../../constants/imageUrl";

const AwardType = (props) => {
  const { values, handleChange, isError } = props;
  const rolesList = [
    {
      label: "UPLOAD CERTIFICATE",
      value: "UPLOAD_CERTIFICATE",
      icon: <img src={imageURL.uploadcertificate} />,
    },
    {
      label: "ENTER MANUALLY",
      value: "ENTER_MANUALLY",
      icon: <img src={imageURL.manualcert} />,
    },
  ];
  return (
    <Row className="award-type-div">
      <Spacer size="30px" />
      <RadioToggle
        data={rolesList}
        name="award_add_type"
        value={values.award_add_type}
        isError={isError("award_add-type")}
      />
    </Row>
  );
};

export default AwardType;
