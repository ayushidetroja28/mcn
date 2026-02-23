import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import InterviewerCard from "../../../../components/InterviewerCard/InterviewerCard";
import { useDispatch } from "react-redux";
import { interviewerListAPI } from "../../../../services/slices/sessionSlice";
import { Loader } from "../../../../components";
import { useSelector } from "react-redux";
import { Row } from "reactstrap";
import { Col } from "react-bootstrap";
import DetailsModal from "../../../Sessions/ScheduleInterview/Steps/Modal/DetailsModal";
import { jobInterviewerListAPI } from "../../../../services/slices/jobSlice";

const ChooseInterviewer = (props) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { values, setFieldValue } = props;
  const [modalShow, setModalShow] = useState(false);
  const [selectedData, setSelectedData] = useState();
  const [selectedID, setSelectedID] = useState(values?.interviewer_id);

  useEffect(() => {
    dispatch(jobInterviewerListAPI({ "skill": values.skills_and_level }));
    if (values?.interview_type === "ai_interview") {
      values.interviewer_id = 411;
      setSelectedID(411);
      values.token = 200;
      values.designation = "AI Interviewer";
    }
  }, [])

  const { jobInterviewerListData, loading } = useSelector((state) => state.job);

  useEffect(() => {
    if (jobInterviewerListData?.length > 0 && selectedID) {
      jobInterviewerListData.map((item) => {
        if (selectedID === item?.user_id) {
          values.time_slots = JSON.parse(item.time_slot);
        }
      })
    }
  }, [jobInterviewerListData])

  const clickInterviewer = (e) => {
    values.interviewer_id = e.user_id;
    setSelectedID(e.user_id);
    values.time_slots = JSON.parse(e.time_slot);
    values.token = e.tokens_required;
    values.designation = e.designation;
  };

  const clickToView = (e) => {
    setSelectedData(e);
    setModalShow(true);
  };

  return (
    <div className="choose-skill-div">
      {loading && <Loader />}
      <div className="rec-row row mb-5">
        <Row className="match-height" style={{ marginBottom: "8rem" }}>
          {values?.interview_type === "ai_interview" ? (
            <Col sm="12" md="6" lg="4" xl="3" className="mt-2">
              <InterviewerCard
                title={"AI Interviewer"}
                rating={4.5}
                companyName={"AI Interviewe"}
                experience={"20 years"}
                coins={200}
                btn_name={`SELECTED`} />
            </Col>
          ) : (
            (jobInterviewerListData || [])?.map((radio, idx) => (
              <Col sm="12" md="6" lg="4" xl="3" className="mt-2" key={idx}>
                <InterviewerCard
                  name={radio?.first_name ? `${radio?.first_name + " " + radio?.last_name}` : ''}
                  title={radio?.designation}
                  rating={4.5}
                  companyName={radio?.current_company}
                  experience={(radio?.total_experience || 0) + " years"}
                  coins={radio?.tokens_required || 0}
                  btn_name={`${selectedID === radio.user_id ? 'SELECTED' : 'SELECT'}`}
                  btn2_name={"VIEW"}
                  onClick={() => clickInterviewer(radio)}
                  onClickBtn2={() => clickToView(radio)} />
              </Col>
            ))
          )}
        </Row>

      </div>

      <DetailsModal
        selectedData={selectedData}
        show={modalShow}
        onHide={() => setModalShow(false)}
        data={{ details_title: "Interviewer Details", session: "Interview" }}
      />
    </div>
  );
};

export default ChooseInterviewer;
