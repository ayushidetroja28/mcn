import React, { useEffect } from 'react'
import { InterviewCard, PageHeader } from '../../../components';
import { useDispatch } from 'react-redux';
import { getMeetingOperationAPI } from '../../../services/slices/meetingOpSlice';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import NoData from '../../../components/NoData/NoData';

const InstructorTrainingOverview = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, getMeetingOperationData } = useSelector((state) => state.meetingOperation)
    useEffect(() => {
        dispatch(getMeetingOperationAPI({ params: `?email=${localStorage.getItem("email")}` }));
    }, [])

    console.log("---------------", getMeetingOperationData);

    return (
        <div>
            <div className="d-flex justify-content-between flex-wrap align-items-end upcoming-header-wrapper">
                <PageHeader className="upcoming-int" title={'Instructor Meeting'} />
            </div>

            {getMeetingOperationData?.map((item) => <>
                <InterviewCard
                    title={item?.topic}
                    subTitle={`Instructor Meeting`}
                    subText={
                        moment(item?.scheduled_time).format("DD MMM YYYY") +
                        (item?.scheduled_time
                            ? " at " + moment(item?.scheduled_time).format("hh:mm:ss")
                            : "")
                    }
                    coins={item?.token ? item?.token : 0}
                    status={item?.status}
                    btn1="JOIN SESSION"
                    onClickBtn1={() =>
                        navigate(`/instructor/room/${window.btoa(JSON.stringify({ id: item?.meeting_id, code: item?.roles?.find(i => i?.role === "host")?.code, email: item?.instructor_email }))}`)
                    }
                />

            </>)}

            {getMeetingOperationData?.length === 0 && <div className='mt-4'><NoData message={"You do not have any Session"} /></div>}

        </div>
    )
}

export default InstructorTrainingOverview