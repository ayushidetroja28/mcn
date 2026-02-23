import moment from "moment";
import { Avatar } from "../../assets";
import { dummyImageWall, firstCap } from "../../utils/utils";
import { ButtonPrimaryOutlined } from "../Buttons/Buttons";
import TextRounded from "../TextRounded";
import "./CEPDetailItem.css";
import ButtonComponent from "../Button";

export default function CEPDetailItem({ item, clickOnEdit }) {

  return (
    < div className="wall-card-container h-100" >
      <div className="d-flex justify-content-between">
        <div className="d-flex">
          <div className='my-auto'>
            {item?.meta?.profile_photo ? <img
              alt=""
              className="rounded-5 border border-1"
              src={item?.meta?.profile_photo || Avatar}
              height="30"
              width="30"
            /> : dummyImageWall(item?.meta?.first_name, item?.meta?.last_name, item?.username, "30px", "12px")}
          </div>
          <div className="d-flex flex-column mx-2 my-auto">
            <span>
              <span className="name">{(item?.meta?.first_name ? (item?.meta?.first_name + " " + item?.meta?.last_name) : firstCap(item?.username))}</span>
            </span>
            <span className="duration">{moment(item?.planCreatedOn).format("DD MMM YYYY, hh:mm a")}</span>
          </div>
        </div>
        <ButtonComponent
          type="button"
          name="EDIT"
          size="md"
          variant="outline-primary"
          onClick={() => clickOnEdit(item?.id)}
        />
      </div>
      {/* <div className="d-flex">
        {item?.skillsRequired?.map((skill, i) => {
          return (
            <TextRounded key={i} text={skill?.skill} id={`profile_techskill_${i}`} />
          );
        })}
      </div> */}
      <div className='d-flex'>
        <div className='d-flex'>
          <span className="sub-name-value">{item?.currentPosition}</span>
          <span className="sub-name-value mx-2">{'---->'}</span>
          <span className="sub-name-value">{item?.aspiredPosition}</span>
        </div>
      </div>
      <div className='d-flex'>
        <div className='d-flex flex-column'>
          <span className="sub-name-value">Days as per user: {item?.timeCommitment?.days_as_per_user_commitment}</span>
          <span className="sub-name-value">Days required: {item?.timeCommitment?.average_days_required}</span>
          <span className="sub-name-value">Hours: {item?.timeCommitment?.total_course_duration_in_hours}</span>
        </div>
      </div>

    </div>
  );
}
