import React from "react";
import showPwdImg from "../../assets/svg/show-password.svg";
import hidePwdImg from "../../assets/svg/hide-password.svg";
import { useState } from "react";

const PasswordIcon = ({ isShowPassword, onClick }) => {
  return (
    <img
      title={isShowPassword ? "Hide password" : "Show password"}
      src={isShowPassword ? hidePwdImg : showPwdImg}
      onClick={() => onClick()}
    />
  );
};

export default PasswordIcon;