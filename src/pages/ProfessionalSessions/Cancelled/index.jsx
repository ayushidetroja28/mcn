import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Col, Row } from 'reactstrap';
import { InterviewCard, Loader, PageHeader } from '../../../components';
import { cancelInterviewerListAPI, rejectInterviewerListAPI, upcomingProfessionalSessionAPI } from '../../../services/slices/sessionSlice';
import NoData from '../../../components/NoData/NoData';
import CustomPagination from '../../../components/Table/CustomTable';

const Cancelled = ({ data }) => {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const dispatch = useDispatch();

  useEffect(() => {
    if (data?.api_main_route) {
      setCurrentPage(1);
      active === 0 && dispatch(
        cancelInterviewerListAPI({
          path: `${data?.api_main_route}?count=${perPage}&page=${1}&status=cancelled`,
        })
      );
      active === 1 && dispatch(
        rejectInterviewerListAPI({
          path: `${data?.api_main_route}?count=${perPage}&page=${1}&status=reject`,
        })
      )
    }
  }, [data, active])

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    active === 0 && dispatch(
      cancelInterviewerListAPI({
        path: `${data?.api_main_route}?count=${perPage}&page=${pageNumber}&status=cancelled`,
      })
    );
    active === 1 && dispatch(
      rejectInterviewerListAPI({
        path: `${data?.api_main_route}?count=${perPage}&page=${pageNumber}&status=reject`,
      })
    )
  };

  const { cancelInterviewerListData, rejectInterviewerListData, cancelInterviewerListDataPagination, rejectInterviewerListDataPagination, loading } = useSelector((state) => state.session);

  return (
    <>
      {loading && <Loader />}
      <PageHeader title={data?.head} />
      <div className="">
        <div
          onClick={() => {
            setActive(0);
          }}
          className={`cursor-pointer interview-tabs ${active === 0 ? "active" : ""
            }`}
        >
          <span>Cancelled</span>
        </div>
        <div
          onClick={() => setActive(1)}
          className={`cursor-pointer interview-tabs ${active === 1 ? "active" : ""
            }`}
        >
          <span>Rejected</span>
        </div>
      </div>
      <Row style={{ marginBottom: "3rem" }}>
        <Col>
          {active === 0 && <>
            {data?.type === "interview" &&
              cancelInterviewerListData?.map((item) => (
                <InterviewCard
                  title={item?.subject}
                  subTitle={`Attendee - ${item?.first_name} ${item?.last_name}`}
                  subText={
                    moment(item?.interview_date).format("DD MMM YYYY") +
                    (item?.interview_time ? " at " + item?.interview_time : "")
                  }
                  coins={item?.token ? item?.token : 0}
                  status={item?.status}
                  reason={item?.reason_for_cancel || ""}
                />
              ))}
            {data?.type === "mentor" &&
              cancelInterviewerListData?.map((item) => (
                <InterviewCard
                  title={item?.subject}
                  subTitle={`Attendee - ${item?.first_name} ${item?.last_name}`}
                  subText={
                    moment(item?.mentoring_date).format("DD MMM YYYY") +
                    (item?.mentoring_time ? " at " + item?.mentoring_time : "")
                  }
                  coins={item?.token ? item?.token : 0}
                  status={item?.status}
                  reason={item?.reason_for_cancel || ""}
                />
              ))}
            {data?.type === "coach" &&
              cancelInterviewerListData?.map((item) => (
                <InterviewCard
                  title={item?.subject}
                  subTitle={`Attendee - ${item?.first_name} ${item?.last_name}`}
                  subText={
                    moment(item?.coaching_date).format("DD MMM YYYY") +
                    (item?.coaching_time ? " at " + item?.coaching_time : "")
                  }
                  coins={item?.token ? item?.token : 0}
                  status={item?.status}
                  reason={item?.reason_for_cancel || ""}
                />
              ))}
          </>}
          {active === 1 && <>
            {data?.type === "interview" &&
              rejectInterviewerListData?.map((item) => (
                <InterviewCard
                  title={item?.subject}
                  subTitle={`Attendee - ${item?.first_name} ${item?.last_name}`}
                  subText={
                    moment(item?.interview_date).format("DD MMM YYYY") +
                    (item?.interview_time ? " at " + item?.interview_time : "")
                  }
                  coins={item?.token ? item?.token : 0}
                  status={item?.status}
                  reason={item?.reason_for_rejection || ""}
                />
              ))}
            {data?.type === "mentor" &&
              rejectInterviewerListData?.map((item) => (
                <InterviewCard
                  title={item?.subject}
                  subTitle={`Attendee - ${item?.first_name} ${item?.last_name}`}
                  subText={
                    moment(item?.mentoring_date).format("DD MMM YYYY") +
                    (item?.mentoring_time ? " at " + item?.mentoring_time : "")
                  }
                  coins={item?.token ? item?.token : 0}
                  status={item?.status}
                  reason={item?.reason_for_rejection || ""}
                />
              ))}
            {data?.type === "coach" &&
              rejectInterviewerListData?.map((item) => (
                <InterviewCard
                  title={item?.subject}
                  subTitle={`Attendee - ${item?.first_name} ${item?.last_name}`}
                  subText={
                    moment(item?.coaching_date).format("DD MMM YYYY") +
                    (item?.coaching_time ? " at " + item?.coaching_time : "")
                  }
                  coins={item?.token ? item?.token : 0}
                  status={item?.status}
                  reason={item?.reason_for_rejection || ""}
                />
              ))}

          </>}

          {(active === 0 && cancelInterviewerListData?.length === 0) && (
            <NoData message={"You do not have any Cancelled Session"} />
          )}
          {(cancelInterviewerListData?.length === 0 && active === 1) && (
            <NoData message={"You do not have any Reject Session"} />
          )}


        </Col>


      </Row>
      <div>
        <CustomPagination
          totalCount={active === 0 ? cancelInterviewerListDataPagination?.total_records : rejectInterviewerListDataPagination?.total_records}
          pageNumber={currentPage}
          perPage={10}
          handlePageChange={handlePageChange}
        />

      </div>
    </>

  )
}

export default Cancelled