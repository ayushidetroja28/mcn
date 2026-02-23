import "./LeaderboardItem.css";
import avatar from "../../assets/images/avatar1.jpg";
import { dummyImage } from "../../utils/utils";

export default function LeaderboardItem({ rank, first_name, last_name, profile_score, profile_photo }) {
  return (
    <div className="leader-board-item-container">
      <div className="leader-board-item-list-item-container">
        <div className="leader-board-item-list-item-wrapper">
          <div className="leader-board-item-rank-container text-tiny-bold">
            {rank}
          </div>
          <div
            className={`activity-count-container leader-board-activity-list-item-container`}
          >
            <div
              className={`activity-count-image-container activity-count-avatar-image activity-list-item-image-container`}
            >
              {profile_photo ? <img
                src={profile_photo}
                alt="avatar"
                className="activity-count-image activity-list-item-image"
              /> : dummyImage(first_name, last_name, "", "35px")}

            </div>
            <div className="activity-count-text-container">
              <h1 className="date-1">{first_name}</h1>
              {/* <h1 className="label-1 activity-count-text leader-board-count-text">
                10 Level
              </h1> */}
            </div>
          </div>
        </div>
        <div className="leader-board-item-score-container header-4">
          {profile_score}
        </div>
      </div>
    </div>
  );
}
