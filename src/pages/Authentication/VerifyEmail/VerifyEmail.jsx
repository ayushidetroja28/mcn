import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";


import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { Loader } from "../../../components";
import { verifyEmailAPI } from "../../../services/slices/authSlice";
import "./VerifyPhone.styles.scss";

const VerifyEmail = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const location = useLocation();
  const params = new URLSearchParams(location.search);

  // Get individual parameters
  const code = params.get('code');
  const username = params.get('username');
  const clientId = params.get('clientId');

  useEffect(() => {
    submit();
  }, [])

  const submit = () => {
    const payload = {
      "username": username,
      "action": "confirm_sign_up",
      "confirmation_code": code,
      "clientId": clientId
    }
    dispatch(verifyEmailAPI(payload)).then((res) => {
      console.log("-----res---------", res);

      if (res?.data?.status === 200) {
        toast.success("Your email address has been verified successfully!")
        navigate("/");
      } else {
        toast.error(res?.message);
      }
    })
  }

  return (
    <>
      <Loader />
      {/* <VerifyEmailModal/> */}
    </>
  );
};

export default VerifyEmail;
