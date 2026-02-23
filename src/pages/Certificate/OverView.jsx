import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { getEnrolledCertificateAPI } from '../../services/slices/certificationSlice';
import { useSelector } from 'react-redux';
import CertificateCard from '../../components/CertificateCard/CertificateCard';
import moment from 'moment/moment';
import { useNavigate } from 'react-router-dom';

const OverView = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { getEnrolledCertificateData } = useSelector((state) => state.certification);

    useEffect(() => {
        dispatch(getEnrolledCertificateAPI());
    }, [])


    const onClick = (id) => {
        id && navigate(`/certificate/overview/${id}`);
    }
    const onClickAward = () => {

    }
    return (
        <div>
            <div className="pt-5 pb-3 px-3 d-flex justify-content-between">
                <h4 className="header-2">Certificates</h4>
            </div>
            <div className="low-hr" />

            <div className='mt-3'>
                {getEnrolledCertificateData?.certifications?.map((item) => <>
                    <CertificateCard
                        name={item?.name}
                        total_assigned_activity={Number(item?.total_assigned_activity)}
                        total_completed_activity={Number(item?.total_completed_activity)}
                        status={item?.status}
                        coins={500}
                        enrollment_date={moment(item?.enrollment_date).format("DD MMM YYYY")}
                        completion_date={item?.completion_date ? moment(item?.completion_date).format("DD MMM YYYY") : null}
                        award_status={item?.award_status}
                        btn1={"Activity"}
                        btn2={"Award"}
                        onClick={() => onClick(item?.certification_id)}
                        onClickAward={onClickAward}
                    />
                </>)}
            </div>

        </div>
    )
}

export default OverView