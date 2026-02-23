import React from 'react'
import { Avatar } from '../../../../assets'
import { dummyImage, dummyImageWall, firstCap, timeDifference } from '../../../../utils/utils'

const TrainingWallCard = ({ item }) => {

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
                        <span className="name">{localStorage.getItem("user_name") === item?.username ? "You" : (item?.meta?.first_name ? (item?.meta?.first_name + " " + item?.meta?.last_name) : firstCap(item?.username))}</span>
                        <span className="duration">{` ${item?.activity_type} this training`}</span>
                    </span>
                    <span className="duration">{timeDifference(item?.activity_on)}</span>
                </div>
            </div>
            <div className='d-flex gap-2'>
                <img src={item?.meta?.thumbnail} height={80} className='rounded rounded-2' />
                <div className='d-flex flex-column'>
                    <span className="module-name">{item?.meta?.name || item?.name}</span>
                    <span className="sub-name-value">{item?.meta?.description}</span>
                </div>
            </div>

        </div>
    )
}

export default TrainingWallCard