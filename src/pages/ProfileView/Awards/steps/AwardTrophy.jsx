import React from "react";
import { Row } from "react-bootstrap";
import {
  ImagesUpload,
  Spacer
} from "../../../../components";

const AwardTrophy = (props) => {
  return (
    <Row>
      <Spacer size="20px" />
      <ImagesUpload accept="image/*" name="trophies" isMultiple={true} {...props} />
    </Row>
  );
};

export default AwardTrophy;
