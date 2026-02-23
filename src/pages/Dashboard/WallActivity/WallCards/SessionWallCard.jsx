import React from 'react'
import { Avatar } from '../../../../assets'
import { dummyImage, dummyImageWall, firstCap, timeDifference } from '../../../../utils/utils'
import moment from 'moment'

const SessionWallCard = ({ item, type }) => {

    let session = type === 'interview' ? 'Interview' : type === 'mentor' ? 'Mentoring session' : type === 'coach' ? 'Coaching session' : 'Interview';
    let session_first_name = type === 'mentor' ? 'mentor_first_name' : type === 'coach' ? 'coach_first_name' : 'mentor_first_name';
    let session_last_name = type === 'mentor' ? 'mentor_last_name' : type === 'coach' ? 'coach_last_name' : 'mentor_last_name';
    let date = type === 'mentor' ? 'mentoring_date' : type === 'coach' ? 'coaching_date' : 'mentoring_date';
    let time = type === 'mentor' ? 'mentoring_time' : type === 'coach' ? 'coaching_time' : 'mentoring_time';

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
                    <span className='sub-name'>{session} on - <span className="sub-name-value">{moment(item?.meta?.[date]).format("DD MMM YYYY") +
                        (item?.meta?.[time]
                            ? " at " + item?.meta?.[time]
                            : "")}</span></span>
                    <span className='sub-name'>{session} by - <span className="sub-name-value">{item?.meta?.[session_first_name] + " " + item?.meta?.[session_last_name]}</span></span>
                </div>
            </div>

        </div>
    )
}

export default SessionWallCard