import starImage from "../../assets/images/survey/star-image.png";
import avatar from "../../assets/images/avatar1.jpg";
import "./TrainingFeedback.css";
import moment from "moment";

export default function TrainingFeedback(props) {

  return (
    <div className="training-feedback-container">
      {props.data.map((item, index) => {
        return (
          <div className="training-feedback-wrapper" key={index}>
            <img
              src={avatar}
              alt="avatar"
              className="training-feedback-user-image"
            />
            <div className="training-feedback-right-container">
              <h1 className="text-1 training-feedback-user-name">
                {item.username}
              </h1>
              <div className="training-rating-duration-container">
                <div className="training-rating-container">
                  <h1 className="text-very-tiny-bold training-rating-text">
                    {item?.feedback?.rating || 0}
                  </h1>
                  <img
                    src={starImage}
                    alt=""
                    className="training-rating-star-image"
                  />
                </div>
                <div className="training-duration-container text-very-tiny-bold">
                  {moment(item?.date).format("DD MMM YYYY")}
                </div>
              </div>
              <div className="training-description-container text-2b">
                {item.feedback?.optional || ""}
                {/* <div>Best suited for : <span>{item.feedback?.suited_for || ""}</span></div>
                <div>Most liked : <span>{item.feedback?.most_liked || ""} </span></div>
                <div>Expectations met? : <span>{item.feedback?.expectations_met || ""} </span></div>
                <div>Course was : <span>{item.feedback?.cource_was || ""} </span></div>
                <div>Other : <span>{item.feedback?.optional || ""} </span></div> */}

              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
