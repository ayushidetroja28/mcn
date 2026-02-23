import { useSelector } from 'react-redux';
import { Col, Row } from 'reactstrap';
import InterviewerCard from '../../../components/InterviewerCard/InterviewerCard';
import NoSurveys from '../../../components/NoSurveys/NoSurveys';

const SessionList = ({ activeIndex, setActivePayload, type, setModal }) => {

    const { searchListData, loading } = useSelector((state) => state.search);
    const createPayload = (data) => {
        setActivePayload({
            "activityId": data?.user_id,
            "name": type === 'interviewer' ? 'Custom Interview' : type === 'mentor' ? 'Custom mentoring session' : 'Custom coaching sessions',
            "type": type === 'interviewer' ? 'interviews' : type === 'mentor' ? 'mentoring_sessions' : 'coaching_sessions',
            "resourceStatus": "pending",
            "interview_type": "normal"
        })
        setModal(true);
    }

    return (
        <div>
            <Row className="match-height rec-row">
                {(searchListData?.results || []).map((data, index) => {
                    return (
                        <Col sm="12" md="6" className="mt-2" key={index}>
                            <InterviewerCard
                                disabledBtn1={activeIndex === null}
                                name={data?.first_name ? `${data?.first_name + " " + data?.last_name}` : ''}
                                // disabledBtn1={!activeIndex}
                                title={data?.designation}
                                rating={4.5}
                                companyName={data?.current_company}
                                experience={(data?.total_experience || 0) + " years"}
                                coins={data?.tokens_required || 0}
                                btn_name={`ADD ${type === 'interviewer' ? 'INTERVIEW' : type === 'mentor' ? 'MENTOR' : 'COACH'}`}
                                onClick={() => createPayload(data)}
                            />
                        </Col>
                    );
                })}
            </Row>

            {searchListData?.results?.length === 0 && (
                <div className="recommended-projects-no-data-container">
                    <NoSurveys text={`No Trainings found`} />
                </div>
            )}
        </div>
    )
}

export default SessionList