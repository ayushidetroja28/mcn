import React from "react";
import { Button } from "react-bootstrap";
import "./Button.styles.scss";

const ButtonComponent = ({
  name,
  btnSm,
  btnWidth,
  iconFront,
  iconBack,
  ...rest
}) => {
  return (
    <Button className="btn-main" style={{ width: btnWidth }} {...rest}>
      {iconBack} {name} {iconFront}
    </Button>
  );
};

export default ButtonComponent;
