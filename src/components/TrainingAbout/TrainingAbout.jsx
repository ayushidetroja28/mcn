import listIcon from "../../assets/images/survey/group-16@3x.png";
import "./TrainingAbout.css";

export default function TrainingAbout(props) {
  return (
    <div className="training-about-container">
      <p className="text-1 training-about-description">{props.description}</p>
      {/* <h1 className="header-4 training-about-sub-header">
        This training includes
      </h1> */}
      {props.includes?.map((item, index) => {
        return (
          <div className="text-2a test-common-user-list-item" key={index}>
            <img
              className="test-common-user-list-image"
              src={listIcon}
              alt="list item"
            />
            <p>{item}</p>
          </div>
        );
      })}
    </div>
  );
}
