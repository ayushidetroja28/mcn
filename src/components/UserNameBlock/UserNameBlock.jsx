import "./UserNameBlock.css"
import avatar from "../../assets/images/avatar1.jpg"
import { dummyImage, firstCap } from "../../utils/utils";

export default function UserNameBlock(props) {

  return (
    <div className="user-name-block-container">
      <h1 className="title-7 user-name-block-question-text">{props.numberOfResponses} Responses</h1>
      {props.userResponse.map((response, index) => {
        return (
          <div className="user-name-block-text-wrapper" key={index}>
            {response?.profile_photo ? <img className="user-name-block-avatar-image" src={response?.profile_photo || avatar} alt="avatar" /> : dummyImage(response?.first_name, response?.last_name, response?.user_name, "30px", "12px")}
            {/* <img className="user-name-block-avatar-image" src={avatar} alt="avatar" /> */}
            <h1 className="text-3 user-name-block-text">{response?.first_name ? (firstCap(response?.first_name) + " " + firstCap(response?.last_name)) : firstCap(response?.user_name)}</h1>
          </div>
        );
      })}
    </div>
  );
}
