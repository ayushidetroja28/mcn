import React from 'react'
import { Avatar } from '../../../../assets'
import { dummyImage, dummyImageWall, firstCap, timeDifference } from '../../../../utils/utils'
import moment from 'moment'

const InterviewWallCard = ({ item, type }) => {

    let session = type === 'interview' ? 'Interview' : type === 'mentor' ? 'Mentoring session' : type === 'coach' ? 'Coaching session' : 'Interview';
    let session_taker = type === 'interview' ? 'interviewer_info' : type === 'mentor' ? 'mentor_info' : type === 'coach' ? 'coach_info' : 'interviewer_info';

    return (
        < div className="wall-card-container" >
            <div className="d-flex">
                <div className='my-auto'>
                    {item?.meta?.profile_photo ? <img
                        alt=""
                        className="rounded-5 border border-1"
                        src={item?.meta?.profile_photo || Avatar}
                        height="30"
                        width="30"
                    /> : dummyImageWall(item?.meta?.first_name, item?.meta?.last_name, item?.meta?.username, "30px", "12px")}
                </div>
                <div className="d-flex flex-column mx-2 my-auto">
                    <span>
                        <span className="name">{localStorage.getItem("user_name") === item?.username ? "You" : (item?.meta?.first_name ? (item?.meta?.first_name + " " + item?.meta?.last_name) : firstCap(item?.username))}</span>
                        <span className="duration">{` ${item?.activity_type} this ${type}`}</span>
                    </span>
                    <span className="duration">{timeDifference(item?.activity_on)}</span>
                </div>
            </div>
            <div className='d-flex'>
                <div className='d-flex flex-column'>
                    <span className="module-name">{item?.name}</span>
                    <span className="sub-name-value">{item?.meta?.description}</span>
                </div>
            </div>
            <div className='d-flex justify-content-between'>
                <div className='d-flex flex-column'>
                    <span className='sub-name'>{session} on - <span className="sub-name-value">{moment(item?.meta?.interview_date).format("DD MMM YYYY") +
                        (item?.meta?.interview_time
                            ? " at " + item?.meta?.interview_time
                            : "")}</span></span>
                    <span className='sub-name'>{session} by - <span className="sub-name-value">{item?.meta?.interviewer_first_name + " " + item?.meta?.interviewer_last_name}</span></span>
                </div>
                <div className='mt-auto'>
                    {item?.meta?.interview_type && <span className=" started-detail-completion-pending sub-name-value">{item?.meta?.interview_type === "normal" ? "Physical Interview" : item?.meta?.interview_type === "ai_interview" ? "AI Interview" : item?.meta?.interview_type === "resume_interview" ? "Resume Interview" : ''}</span>}

                </div>
            </div>

        </div>
    )
}

export default InterviewWallCard