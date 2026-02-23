import React from 'react'
import { Avatar } from '../../../../assets'
import { dummyImage, dummyImageWall, firstCap, timeDifference } from '../../../../utils/utils'

const ConnectionWallCard = ({ item }) => {

    return (
        < div className="wall-card-container" >
            <div className="d-flex">
                <div className='my-auto'>
                    {item?.meta?.connection_requester_profile_photo ? <img
                        alt=""
                        className="rounded-5 border border-1"
                        src={item?.meta?.connection_requester_profile_photo || Avatar}
                        height="30"
                        width="30"
                    /> : dummyImageWall(item?.meta?.connection_requester_first_name, item?.meta?.connection_requester_last_name, item?.meta?.connection_reqester_username, "30px", "12px")}
                </div>
                <div className="d-flex flex-column mx-2 my-auto">
                    <span>
                        <span className="name">{localStorage.getItem("user_name") === item?.username ? "You" : (item?.meta?.connection_requester_first_name ? (item?.meta?.connection_requester_first_name + " " + item?.meta?.connection_requester_last_name) : firstCap(item?.connection_reqester_username))}</span>
                        <span className="duration">{` accepted connection request`}</span>
                    </span>
                    <span className="duration">{timeDifference(item?.activity_on)}</span>
                </div>
            </div>

        </div>
    )
}

export default ConnectionWallCard