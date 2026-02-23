import moment from "moment";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Col, Row } from "reactstrap";
import { InterviewCard, Loader, PageHeader } from "../../../components";
import { pastProfessionalSessionAPI } from "../../../services/slices/sessionSlice";
import NoData from "../../../components/NoData/NoData";
import CustomPagination from "../../../components/Table/CustomTable";

const Past = ({ data }) => {
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  const dispatch = useDispatch();

  useEffect(() => {
    if (data?.api_main_route) {
      dispatch(
        pastProfessionalSessionAPI({
          path: `${data?.api_main_route}?count=${perPage}&page=${currentPage}&status=done`,
        })
      );
    }
  }, [data]);
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    dispatch(pastProfessionalSessionAPI({ path: `${data?.api_main_route}?count=${perPage}&page=${pageNumber}&status=done` }))
  };

  const { pastProfessionalSessionData, pastProfessionalSessionPaginationData, loading } = useSelector(
    (state) => state.session
  );

  return (
    <>
      {loading && <Loader />}
      <Row style={{ marginBottom: "3rem" }}>
        <Col>
          <PageHeader title={data?.head} />
          {data?.type === "interview" &&
            pastProfessionalSessionData?.map((item, index) => (
              <InterviewCard
                key={index}
                title={item?.subject}
                subTitle={`Attendee - ${item?.first_name} ${item?.last_name}`}
                subText={
                  moment(item?.interview_date).format("DD MMM YYYY") +
                  (item?.interview_time ? " at " + item?.interview_time : "")
                }
                coins={200}
                status={item?.status}
                interviewType="past"
                onClick={() => navigate(`${data?.path + "/" + item?.id}`)}
              />
            ))}
          {data?.type === "mentor" &&
            pastProfessionalSessionData?.map((item, index) => (
              <InterviewCard
                key={index}
                title={item?.subject}
                subTitle={`Attendee - ${item?.first_name} ${item?.last_name}`}
                subText={
                  moment(item?.mentoring_date).format("DD MMM YYYY") +
                  (item?.mentoring_time ? " at " + item?.mentoring_time : "")
                }
                coins={200}
                status={item?.status}
                interviewType="past"
                onClick={() => navigate(`${data?.path + "/" + item?.id}`)}
              />
            ))}
          {data?.type === "coach" &&
            pastProfessionalSessionData?.map((item, index) => (
              <InterviewCard
                key={index}
                title={item?.subject}
                subTitle={`Attendee - ${item?.first_name} ${item?.last_name}`}
                subText={
                  moment(item?.coaching_date).format("DD MMM YYYY") +
                  (item?.coaching_time ? " at " + item?.coaching_time : "")
                }
                coins={200}
                status={item?.status}
                interviewType="past"
                onClick={() => navigate(`${data?.path + "/" + item?.id}`)}
              />
            ))}
        </Col>
      </Row>

      <div className="mt-4">
        {(pastProfessionalSessionData?.length === 0) && (
          <NoData message={"You do not have any Past Session"} />
        )}
      </div>

      <div>
        <CustomPagination
          totalCount={pastProfessionalSessionPaginationData?.total_records || 0}
          pageNumber={currentPage}
          perPage={perPage}
          handlePageChange={handlePageChange}
        />

      </div>
    </>
  );
};

export default Past;
