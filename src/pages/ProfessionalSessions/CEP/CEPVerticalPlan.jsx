import React, { useEffect, useState } from 'react'
import { getCEPPlanByIDAPI } from '../../../services/slices/sessionSlice'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux';
import { Button } from 'reactstrap';
import { PLUS_SIGN, PLUS_SIGN_ACTIVE } from '../../../assets';
import { Loader } from '../../../components';

const CEPVerticalPlan = ({ id, setActiveIndex, activeIndex, setUpdatedActivity, updatedActivity }) => {

    const dispatch = useDispatch();
    const { getCEPPlanByIDData, loading } = useSelector((state) => state.session)

    useEffect(() => {
        dispatch(getCEPPlanByIDAPI({ id }))
    }, [])

    useEffect(() => {
        if (getCEPPlanByIDData?.activities?.length > 0) {
            let a = [];
            getCEPPlanByIDData?.activities?.map((item) => {
                a.push(item);
            })
            setUpdatedActivity(a);
        }
    }, [getCEPPlanByIDData])

    console.log("----getCEPPlanByIDData-----", updatedActivity);

    return (
        <div className='overflow-y-auto' style={{ height: `${window.innerHeight - 180}px` }}>
            {loading && <Loader />}
            <img onClick={() => setActiveIndex(0)} src={activeIndex === 0 ? PLUS_SIGN_ACTIVE : PLUS_SIGN} height={24} width={24} className='cursor-pointer' />
            {updatedActivity?.map((item, index) => <>
                <div className='d-flex flex-column'>
                    <div className='cep-activity-css' style={{ marginLeft: "10px" }}>
                        <div className='d-flex align-items-center h-100 ms-2'>
                            <div className=''>
                                <div className='header text-start'>{item?.name}</div>
                                <div className='sub-header text-start'>{item?.type}</div>
                            </div>
                        </div>
                    </div>
                    <img onClick={() => setActiveIndex(index + 1)} src={activeIndex === (index + 1) ? PLUS_SIGN_ACTIVE : PLUS_SIGN} height={24} width={24} className='cursor-pointer' />
                </div>
            </>)}
        </div>
    )
}

export default CEPVerticalPlan