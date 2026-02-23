import React from 'react'
import VideoHeader from '../../components/Header/VideoHeader'
import ReactPlayer from 'react-player'
import { useParams } from 'react-router-dom';

const Video = () => {
    let { id } = useParams();

    return (
        <div>
            <VideoHeader />
            <div className='padding-top-responsive-pahsus px-2'>

                <div className=" video-wrapper-pahsus">
                    <ReactPlayer
                        url={`https://player.vimeo.com/video/${id}`}
                        controls
                        width={"100%"}
                        height={"100%"}
                    />
                </div>
            </div>
        </div>
    )
}

export default Video