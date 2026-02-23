import coin from "../../assets/images/icons/coin.png";
import { ButtonPrimary, ButtonPrimaryOutlined } from "../Buttons/Buttons";
import { getDate } from "../Survey/utilities/helpers";
import "./ExtendTrainingsCard.css";

export default function ExtendTrainingsCard(props) {
  return (
    <div className={`training-card-container`}>
      <img src={props.image} alt="" className={`training-card-image ${props?.status === "done" ? 'cursor-pointer' : ''}`} onClick={() => props?.status === "done" ? props?.onClickCard() : ''} />
      <h1 id='title' className="title-5">{props.title}</h1>
      <div
        id='date'
        className={`coin-duration-container ${props.date ? "coin-duration-container-with-date" : ""
          }`}
      >

        {props.duration && (
          <div className="training-card-duration-date-container w-100">
            <div className="d-flex justify-content-between w-100">
              <div className="duration-container">
                <p id='duration' className="training-card-duration-text training-card-duration">
                  Duration
                </p>
                <p id='duration_value' className="training-card-duration-text training-card-duration-value">
                  {props?.duration || "2 hrs."}
                </p>
              </div>
              {props?.isSearch === true && <p id='duration_value' className="mt-auto training-card-duration-text training-card-duration-value">
                {'Coming soon'}
              </p>}
            </div>
            {props.date && (
              <div className="training-card-date-container">
                <h1 id='date' className="text-3 training-card-date-text">{`${getDate(
                  props.date
                )}`}</h1>
              </div>
            )}
          </div>
        )}
      </div>
      {props.coins && (
        <div className="coin-container">
          <img src={coin} alt="" className="coin-image" />
          <h1 id='coin' className="header-6 coin-image-text">{props.coins || 200}</h1>
        </div>
      )}
      {props.suggestion && (
        <div
          className={`project-detail-completion-container training-project-detail-completion-container text-very-tiny-bold ${props.pending
            ? ""
            : "training-project-detail-completion-pending project-detail-completion-pending"
            }`}
        >
          <h1 id='status' className="text-very-tiny-bold project-detail-completion-text">
            {props.pending ? "Completed" : "Pending"}
          </h1>
        </div>
      )}
      {!props.suggestion && !props.feedback && (
        <ButtonPrimary
          id={props.buttonText}
          backgroundColor="blue-blue"
          title={props.buttonText}
          fullWidth
          onClick={props.onClick}
        />
      )}
      {props.feedback && (
        <ButtonPrimary
          id='view'
          backgroundColor="blue-blue"
          title="view"
          fullWidth
          onClick={props.onClick}
        />
      )}
      {props.suggestion && !props.feedback && !props.pending && (
        <ButtonPrimary
          id={props.buttonText}
          backgroundColor="blue-blue"
          title={props.buttonText}
          fullWidth
          onClick={props.onClick}
        />
      )}
      {props.suggestion && !props.feedback && props.pending && (
        <ButtonPrimaryOutlined
          id={props.buttonText}
          backgroundColor="blue-blue"
          title={props.buttonText}
          fullWidth
          onClick={props.onClick}
        />
      )}
    </div>
  );
}
