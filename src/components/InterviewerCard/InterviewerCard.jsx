import React from "react";
import { AiFillDollarCircle, AiTwotoneStar } from "react-icons/ai";
import ButtonComponent from "../Button";
import "./InterviewerCard.style.scss";
import level from "../../../src/assets/images/icons/destination.png";
import adobe from "../../../src/assets/images/icons/building-start.png";
import { firstCap } from "../../utils/utils";
import coin from "../../../src/assets/images/icons/coin.png";


const InterviewerCard = ({
  name,
  title,
  rating,
  companyName,
  experience,
  coins,
  onClick,
  btn_name,
  btn2_name,
  onClickBtn2,
  disabledBtn1
}) => {

  return (
    <div className="card">
      <div className="card-body">
        {name && <h5 className="card-title">{firstCap(name || "")}</h5>}
        {name ? <h6 style={{ fontSize: '12px' }}>{firstCap(title || "MCN User")}</h6> : <h6 className="card-title">{firstCap(title || "MCN User")}</h6>}
        {/* <div className="ci-rating">
          {rating}
          <AiTwotoneStar />
        </div> */}
        {<p className="card-text">
          <img src={adobe} className="interview-img" />{" "}
          &nbsp;{companyName || 'Techknowledge'}
        </p>}
        <p className="card-text">
          <img src={level} className="interview-img" /> &nbsp;{experience || 6}
        </p>

        <div className="d-flex justify-content-between">
          <span className="my-3 token-tag"><img src={coin} alt="" className="coin-image" />{coins}</span>
          <div></div>
        </div>
        <div className="d-flex justify-content-around">

          <ButtonComponent
            disabled={disabledBtn1 ? disabledBtn1 : ''}
            // type="submit"
            name={btn_name}
            size="sm"
            btnWidth={"100%"}
            onClick={onClick}
          />
          {btn2_name && <ButtonComponent
            className="ms-1"
            name={btn2_name}
            size="sm"
            btnWidth={"100%"}
            variant="outline-primary"
            onClick={onClickBtn2}
          />}

        </div>
      </div>
    </div>
  );
};

export default InterviewerCard;
