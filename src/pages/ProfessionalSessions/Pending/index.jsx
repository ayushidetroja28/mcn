import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Col, Row } from 'reactstrap';
import { InterviewCard, Loader, PageHeader } from '../../../components';
import { pendingProfessionalSessionAPI, rejectAcceptInterviewByInterviewerAPI } from '../../../services/slices/sessionSlice';
import InterviewAcceptConfirm from './InterviewAcceptConfirm';
import InterviewRejectConfirm from './InterviewRejectConfirm';
import NoData from '../../../components/NoData/NoData';
import CustomPagination from '../../../components/Table/CustomTable';
import UserProfileDetailsModal from '../../../components/Modal/UserProfileDetailsModal';

const Pending = ({ data }) => {
  const [modalShow, setModalShow] = useState(false);
  const [acceptModalShow, setAcceptModalShow] = useState(false);
  const [cancelData, setCancelData] = useState();
  const [rejectReason, setRejectReason] = useState("");
  const [acceptData, setAcceptData] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const dispatch = useDispatch();

  useEffect(() => {
    if (data?.api_main_route) {
      callListAPI();
    }
  }, [data])

  const callListAPI = () => {
    dispatch(pendingProfessionalSessionAPI({ path: `${data?.api_main_route}?count=${perPage}&page=${currentPage}&status=all` }))
  }

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    dispatch(pendingProfessionalSessionAPI({ path: `${data?.api_main_route}?count=${perPage}&page=${pageNumber}&status=all` }))
  };

  const handleConfirmReject = () => {
    cancelData.reason_for_rejection = rejectReason;
    dispatch(rejectAcceptInterviewByInterviewerAPI({ path: data?.api_main_route, data: cancelData })).then((res) => {
      if (res?.data?.statusCode === 200) {
        setModalShow(false);
        setRejectReason("");
        callListAPI();
      }
    });
  };

  const handleConfirmAccept = () => {
    if (data?.type === 'interview') {
      acceptData.interview_time = selectedTimeSlot;
    }
    if (data?.type === 'mentor') {
      acceptData.mentoring_time = selectedTimeSlot;
    }
    if (data?.type === 'coach') {
      acceptData.coaching_time = selectedTimeSlot;
    }
    dispatch(rejectAcceptInterviewByInterviewerAPI({ path: data?.api_main_route, data: acceptData })).then((res) => {
      if (res?.data?.statusCode === 200) {
        setAcceptModalShow(false);
        setAcceptData("");
        setTimeSlot("");
        setSelectedTimeSlot("");
        callListAPI();
      }
    });
  };

  const { pendingProfessionalSessionData, pendingProfessionalSessionPaginationData, loading } = useSelector((state) => state.session);

  const [profileModal, setProfileModal] = useState(false);
  const [id, setID] = useState(null);

  return (
    <>
      {loading && <Loader />}
      {profileModal && <UserProfileDetailsModal
        show={profileModal}
        onHide={() => setProfileModal(false)}
        id={id}
      />}
      <Row style={{ marginBottom: "3rem" }}>
        <Col>
          <PageHeader title={data?.head} />
          {data?.type === 'interview' && pendingProfessionalSessionData?.map((item) => (<InterviewCard
            key={item?.id}
            title={item?.subject}
            subTitle={`Attendee - ${item?.first_name} ${item?.last_name}`}
            // onClickSubText={() => { setID(item?.user_id); setProfileModal(true) }}
            // knowYour="Know your candidate"
            subText={moment(item?.interview_date).format("DD MMM YYYY") + (item?.interview_time ? (' at ' + item?.interview_time) : '')}
            coins={200}
            status={item?.status}
            btn1="ACCEPT"
            btn2="REJECT"
            onClickBtn1={() => { setAcceptData({ id: item?.id, status: "accept", candidate_user_id: item?.user_id, interview_time: "" }); setTimeSlot(JSON.parse(item?.requested_time_slots)); setAcceptModalShow(true) }}
            onClick={() => { setCancelData({ id: item?.id, status: "reject", candidate_user_id: item?.user_id, reason_for_rejection: "" }); setModalShow(true) }}
          />))}
          {data?.type === 'mentor' && pendingProfessionalSessionData?.map((item) => (<InterviewCard
            key={item?.id}
            title={item?.subject}
            subTitle={`Attendee - ${item?.first_name} ${item?.last_name}`}
            // onClickSubText={() => { setID(item?.user_id); setProfileModal(true) }}
            // knowYour="Know your candidate"
            subText={moment(item?.mentoring_date).format("DD MMM YYYY") + (item?.mentoring_time ? (' at ' + item?.mentoring_time) : '')}
            coins={200}
            status={item?.status}
            btn1="ACCEPT"
            btn2="REJECT"
            onClickBtn1={() => { setAcceptData({ id: item?.id, status: "accept", candidate_user_id: item?.user_id, mentoring_time: "" }); setTimeSlot(JSON.parse(item?.requested_time_slots)); setAcceptModalShow(true) }}
            onClick={() => { setCancelData({ id: item?.id, status: "reject", candidate_user_id: item?.user_id, reason_for_rejection: "" }); setModalShow(true) }}
          />))}
          {data?.type === 'coach' && pendingProfessionalSessionData?.map((item) => (<InterviewCard
            key={item?.id}
            title={item?.subject}
            subTitle={`Attendee - ${item?.first_name} ${item?.last_name}`}
            // onClickSubText={() => { setID(item?.user_id); setProfileModal(true) }}
            // knowYour="Know your candidate"
            subText={moment(item?.coaching_date).format("DD MMM YYYY") + (item?.coaching_time ? (' at ' + item?.coaching_time) : '')}
            coins={200}
            status={item?.status}
            btn1="ACCEPT"
            btn2="REJECT"
            onClickBtn1={() => { setAcceptData({ id: item?.id, status: "accept", candidate_user_id: item?.user_id, coaching_time: "" }); setTimeSlot(JSON.parse(item?.requested_time_slots)); setAcceptModalShow(true) }}
            onClick={() => { setCancelData({ id: item?.id, status: "reject", candidate_user_id: item?.user_id, reason_for_rejection: "" }); setModalShow(true) }}
          />))}

        </Col>

      </Row>

      <div className="mt-4">
        {(pendingProfessionalSessionData?.length === 0) && (
          <NoData message={"You do not have any Pending Session"} />
        )}
      </div>

      <div>
        <CustomPagination
          totalCount={pendingProfessionalSessionPaginationData?.total_records || 0}
          pageNumber={currentPage}
          perPage={perPage}
          handlePageChange={handlePageChange}
        />

      </div>

      <InterviewRejectConfirm
        show={modalShow}
        data={data}
        onHide={() => setModalShow(false)}
        setRejectReason={setRejectReason}
        rejectReason={rejectReason}
        handleConfirmReject={handleConfirmReject}
      />
      <InterviewAcceptConfirm
        show={acceptModalShow}
        data={data}
        onHide={() => setAcceptModalShow(false)}
        setSelectedTimeSlot={setSelectedTimeSlot}
        selectedTimeSlot={selectedTimeSlot}
        timeSlot={timeSlot}
        handleConfirmAccept={handleConfirmAccept}
      />

    </>

  )
}

export default Pending