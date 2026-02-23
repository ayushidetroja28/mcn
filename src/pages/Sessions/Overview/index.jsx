import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Loader } from '../../../components';
import { checkUpcomingSessionAPI } from '../../../services/slices/sessionSlice';
import OverviewScreen from './OverviewScreen';
import Upcoming from './Upcoming';
import "./Upcoming.styles.scss";

const Overview = ({ data }) => {

    const dispatch = useDispatch();

    useEffect(() => {
        if (data?.[0]?.api_main_route) {
            dispatch(checkUpcomingSessionAPI({ path: `${data?.[0]?.api_main_route}?page=1&count=500&status=accept,pending,reschedule` }))
        }
    }, [data])

    const { checkUpcomingSessionData, loading } = useSelector((state) => state.session);


    return (
        <>

            {loading && <Loader />}
            <div>
                {checkUpcomingSessionData?.length === 0 ? <OverviewScreen data={data?.[0]} /> : <Upcoming data={data?.[1]} />}
            </div>
        </>

    )
}

export default Overview