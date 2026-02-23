import React from 'react'
import { Avatar } from '../../../../assets'
import { dummyImage, dummyImageWall, firstCap, timeDifference } from '../../../../utils/utils'

const ProfileWallCard = ({ item }) => {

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
                    /> : dummyImageWall(item?.meta?.first_name, item?.meta?.last_name, item?.username, "30px", "12px")}
                </div>
                <div className="d-flex flex-column mx-2 my-auto">
                    <span>
                        <span className="name">{localStorage.getItem("user_name") === item?.username ? "Your" : firstCap(item?.username)}</span>
                        <span className="duration">{` ${item?.activity_type === "rank" ? `profile rank is updated to ${item?.meta?.rank || 0} ${item?.meta?.percentage ? ('and percentage is ' + (item?.meta?.percentage || 0) + '%') : ''}` : item?.activity_type === "level_up" ? `profile level is updated to ${item?.meta?.level || 0} ${item?.meta?.percentage ? ('and percentage is ' + (item?.meta?.percentage || 0) + '%') : ''}` : ''}.`}</span>
                    </span>
                    <span className="duration">{timeDifference(item?.activity_on)}</span>
                </div>
            </div>
            <div className='d-flex'>
                <div className='d-flex flex-column'>
                    <span className="module-name">{item?.name}</span>
                    <span className="sub-name-value">{item?.description}</span>
                </div>
            </div>

        </div>
    )
}

export default ProfileWallCard