import { useEffect, useRef, useState } from "react";
import { ButtonPrimary } from "../Buttons/Buttons";
import avatar from "../../assets/images/avatar1.jpg"
import "./TrainingDiscussions.css"
import { useDispatch } from "react-redux";
import { addTrainingCommentAPI, addTrainingDiscussionAPI, getTrainingDiscussionAPI } from "../../services/slices/trainingSlice";
import { useSelector } from "react-redux";
import moment from "moment";
import { firstCap } from "../../utils/utils";

export default function TrainingDiscussions({ training_id }) {
  const dispatch = useDispatch();
  const [value, setValue] = useState("");
  const [id, setID] = useState();
  const input1 = useRef(null);

  const { getTrainingDiscussionData } = useSelector((state) => state.training);

  useEffect(() => {
    dispatch(getTrainingDiscussionAPI(training_id))
  }, [])

  const saveDiscussion = () => {
    if (id) {
      dispatch(addTrainingCommentAPI({
        "thread_discussion_id": Number(id),
        "comment": value
      })).then((res) => {
        if (res?.data?.status === 200) {
          setValue("");
          setID()
          dispatch(getTrainingDiscussionAPI(training_id))
        }
      })
    } else {
      dispatch(addTrainingDiscussionAPI({
        "training_id": Number(training_id),
        "title": value,
        "tag": "dummy"
      })).then((res) => {
        if (res?.data?.status === 200) {
          setValue("");
          dispatch(getTrainingDiscussionAPI(training_id))
        }
      })
    }
  }

  const dummyImage = (firstname) => {
    return firstname?.charAt(0)?.toUpperCase() || "M"
  }

  return (
    <div className="training-discussion-container">
      <textarea
        value={value}
        type="text"
        className="training-notes-input text-2b"
        onChange={(e) => setValue(e.target.value)}
        ref={input1}
      ></textarea>
      <div className="training-notes-save-button-container">
        <ButtonPrimary
          disabled={!value}
          title="Save"
          backgroundColor="blue-blue"
          onClick={saveDiscussion}

        />
      </div>
      <div className="training-discussion-list-container">
        {(getTrainingDiscussionData || []).map((item, index) => {
          return (
            <div className="training-feedback-wrapper" key={index}>
              <div>
                {item?.profile_photo?.[0] ? <img
                  src={item?.profile_photo?.[0] || avatar}
                  alt="avatar"
                  className="training-feedback-user-image"
                /> : <div
                  style={{ padding: "4px 6px", height: "36px", width: "36px" }}
                  className="text-center rounded-5 border-3 border-dark border-opacity-50 text-white border bg-primary">
                  {dummyImage(item?.user_name)}
                </div>}
              </div>
              <div className="training-feedback-right-container training-discussion-right-container">
                <h1 className="text-1 training-feedback-user-name">
                  {firstCap(item?.user_name || "-")}
                </h1>
                <div className="training-rating-duration-container training-discussion-rating-duration-container">
                  <div className="training-duration-container text-very-tiny-bold">
                    {moment.utc(item?.posted_on).local().format("DD MMM YYYY hh:mm a")}
                  </div>
                </div>
                <div className="training-description-container text-2b">
                  {item?.title}
                </div>
                <h1 className="btn-text-3 training-discussion-reply-button cursor-pointer text-primary"
                  onClick={() => { setID(item?.id); input1.current.focus() }}>Reply</h1>

                {item?.comments?.map((item2) => (
                  <div className="ms-2 bg-primary bg-opacity-25 mt-1 p-1 rounded-1 "> {item2?.comment}</div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
