import React from 'react'
import { Avatar } from '../../../../assets'
import { dummyImage, dummyImageWall, firstCap, timeDifference } from '../../../../utils/utils'

const SurveyWallCard = ({ item }) => {

    let first_name = item?.activity_type === "requested" ? item?.meta?.requester_first_name : item?.meta?.creator_first_name;
    let last_name = item?.activity_type === "requested" ? item?.meta?.requester_last_name : item?.meta?.creator_last_name;
    let profile_photo = item?.activity_type === "requested" ? item?.meta?.requester_profile_photo : item?.meta?.creator_profile_photo;

    return (
        < div className="wall-card-container" >
            <div className="d-flex">
                <div className='my-auto'>
                    {profile_photo ? <img
                        alt=""
                        className="rounded-5 border border-1"
                        src={profile_photo || Avatar}
                        height="30"
                        width="30"
                    /> : dummyImageWall(first_name, last_name, item?.username, "30px", "12px")}
                </div>
                <div className="d-flex flex-column mx-2 my-auto">
                    <span>
                        <span className="name">{localStorage.getItem("user_name") === item?.username ? "You" : (first_name ? (first_name + " " + last_name) : firstCap(item?.username))}</span>
                        {item?.activity_type === "requested" ? <span className="duration">{` sent survey request`}</span> :
                            <span className="duration">{` responded survey.`}</span>}
                    </span>
                    <span className="duration">{timeDifference(item?.activity_on)}</span>
                </div>
            </div>
            {item?.activity_type === "requested" && <div className='d-flex'>
                <div className='d-flex flex-column'>
                    <span className="module-name">{item?.meta?.name || item?.name}</span>
                    <span className="sub-name-value">{item?.meta?.description}</span>
                </div>
            </div>}
        </div>
    )
}

export default SurveyWallCard