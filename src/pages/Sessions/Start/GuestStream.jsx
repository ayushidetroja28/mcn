import React, { useEffect } from 'react'
import { connectWithWebSocket } from '../../../utils/wssConnection/wssConnection';
import * as webRTCGroupCallHandler from '../../../utils/webRTC/webRTCGroupCallHandler';
import { useSelector } from 'react-redux';
import GroupCallVideo from './GroupCallVideo';
import { Button } from 'reactstrap';

const GuestStream = () => {

    useEffect(() => {
        connectWithWebSocket("guest");
    }, [])

    useEffect(() => {
        setTimeout(() => {
            webRTCGroupCallHandler.joinGuestGroupCall("", "355ba0fe-e48b-4ff7-8bdd-c4f164952b74");
        }, 3000);
    }, [])

    const { groupCallStreams } = useSelector((state) => state.call);

    console.log("---------------", groupCallStreams);

    const join = () => {
        webRTCGroupCallHandler.joinGuestGroupCall("", "355ba0fe-e48b-4ff7-8bdd-c4f164952b74");
    }
    return (
        <div>
            <Button onClick={() => join()}>Click to join</Button>
            <div className="position-relative h-100 w-100" >
                {
                    (groupCallStreams || [])?.map(stream => {
                        return <GroupCallVideo key={stream?.id} stream={stream} />;
                    })
                }
            </div>
        </div>
    )
}

export default GuestStream