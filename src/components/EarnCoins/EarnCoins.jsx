import "./EarnCoins.css";
import { CoinCounter, Dollar } from "../../assets";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { getTokenForTaskApi } from "../../services/slices/tokenSlice";
import { useEffect } from "react";

export default function EarnCoins(props) {
  const [token, setToken] = useState(0);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getTokenForTaskApi({ task: "survey_rating" })).then((res) =>
      setToken(res?.data?.response?.token_credits || 0)
    );
  }, []);

  return (
    <div className="my-survey-madhuri-container">
      <div className="text-medium-normal my-survey-madhuri-text">
        {props.text} <span className="text-2">{props.number}</span> {props.type}{" "}
        &amp; earn <img src={Dollar} alt="dollar" />
        <span className="header-5 my-survey-coin-text">{token}</span>
      </div>
      <div className="my-survey-madhuri-image">
        <img
          className="my-survey-madhuri-image-image"
          src={CoinCounter}
          alt="madhuri"
        />
      </div>
    </div>
  );
}
