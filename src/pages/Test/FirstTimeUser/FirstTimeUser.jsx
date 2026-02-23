import React, { useState } from "react";
import "./FirstTimeUser.css";
import { useNavigate } from "react-router-dom";
import group5 from "../../../assets/images/icons/group-5.png";
import TestCommon from "../../../components/TestCommon/TestCommon";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { cleanStates } from "../../../services/slices/testSlice";
import { useSelector } from "react-redux";
import { CoinCounter, Dollar } from "../../../assets";
import { getTokenForTaskApi } from "../../../services/slices/tokenSlice";
import { getBackToCEP } from "../../../services/slices/cepSlice";
import { toast } from "react-toastify";

const FirstTimeUser = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { getTokenTransactionsData } = useSelector((state) => state.token);


  useEffect(() => {
    dispatch(cleanStates());
  }, []);

  const scheduleTest = () => {
    if (getTokenTransactionsData?.tokens_remaining > 0) {
      navigate("/test/choose");
    } else {
      toast.error("You have not enough token.")
    }
  };

  const [token, setToken] = useState(0);

  useEffect(() => {
    dispatch(getBackToCEP(false))
    dispatch(getTokenForTaskApi({ task: "test_good_score" })).then((res) =>
      setToken(res?.data?.response?.token_credits || 0)
    );
  }, []);

  return (
    <div className="first-time-user-container">
      <h1 className="header-1 first-time-user-header" id='overview'>Overview</h1>
      <TestCommon
        header="A test will assess what it is that matters most to you and help determine where your goals lie"
        subheader="Hurry up! Take your first step and take Test"
        list={[
          "Test will be typically technical questions based on the skills you have selected during profile completion.",
          "You can also manually selected test as per your skill choice. This assessment will give you an overall view or progress of your technical strength and weakness.",
        ]}
        buttonText="Take test"
        onClick={scheduleTest}
      />

      <div className="feedback-bottom">
        <div className="fixed-bottom first-time-user-madhuri-container">
          <div className="d-flex justify-content-end pb-2 pe-4">
            <div className="rounded-2 shadow-sm bg-white d-flex">
              <div className="px-2 py-4" id='earn'>
                <span className="ms-2">
                  If you pass the test with good score{" "}
                </span>{" "}
                you will earn{" "}
                <img className="my-auto" id='earn_dollar' src={Dollar} height={15} alt="" />{" "}
                <span className="coin-count" id='earn_token_count'>{token}</span>
              </div>
              <img
                className="ms-5 me-3"
                src={CoinCounter}
                height={90}
                alt=""
                style={{ marginTop: "-21px" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FirstTimeUser;
