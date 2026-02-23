import coin from "../../assets/images/icons/coin.png";
import { ButtonPrimary, ButtonPrimaryOutlined } from "../Buttons/Buttons";
import { getDate } from "../Survey/utilities/helpers";
import "./InVideoCard.scss";

export default function InVideoCard(props) {
  return (
    <div className={`training-card-container training h-100`}>
      {props?.image === 'no_image' ? <>
        <div className={`training-card-image ${props?.status === "done" ? 'cursor-pointer' : ''}`} style={{ border: "3px solid #fcc00b", padding: "18px 10px 18px 10px" }}>
          <span className="myCareerNext">
            <span className="my-text text-primary">my</span>
            <span className="career-text text-warning">CareerNext</span>
          </span>

          <div className="mt-1 description-css " style={{ color: "#131747", fontSize: "16px", fontWeight: "700", overflow: 'hidden', maxHeight: '74px' }}>
            {props.title}
          </div>
        </div>
      </> : <>
        <img src={props.image} alt="" className={`training-card-image ${props?.status === "done" ? 'cursor-pointer' : ''}`} onClick={() => props?.status === "done" ? props?.onClickCard() : ''} />
      </>}


      <h1 id='title' className="title-5  description-css">{props.title}</h1>



      <ButtonPrimary
        id={props.buttonText}
        backgroundColor="blue-blue"
        title={props.buttonText}
        fullWidth
        onClick={props.onClick}
      />
    </div>
  );
}
