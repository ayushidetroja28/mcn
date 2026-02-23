import { useSelector } from 'react-redux';
import { Col, Row } from 'reactstrap';
import training1 from "../../../assets/images/photoshop.jpg";
import { ButtonPrimary } from '../../../components/Buttons/Buttons';
import NoSurveys from '../../../components/NoSurveys/NoSurveys';

const TrainingList = ({ activeIndex, setActivePayload, setModal }) => {

    const { searchListData, loading } = useSelector((state) => state.search);
    const duration = (decimalTime) => {
        let hours = Math.floor(decimalTime);
        let minutes = Math.round((decimalTime - hours) * 60);
        return hours + "hrs " + minutes + "min";
    }

    const createPayload = (data) => {
        setActivePayload({
            "activityId": data?.id,
            "name": data?.name,
            "resourceStatus": "pending",
            "type": "trainings"
        })
        setModal(true);
    }
    return (
        <div>
            <Row className="match-height">
                {(searchListData?.results || []).map((data, index) => {
                    return (
                        <Col sm="12" md="6" className="mt-2" key={index}>
                            <div className={`training-card-container`}>
                                <img src={data?.thumbnail || training1} alt="" className={`training-card-image`} />
                                <h1 id='title' className="title-5">{data?.name}</h1>
                                <div
                                    id='date'
                                    className={`coin-duration-container`}
                                >

                                    <div className="training-card-duration-date-container">
                                        <div className="duration-container">
                                            <p id='duration' className="training-card-duration-text training-card-duration">
                                                Duration
                                            </p>
                                            <p id='duration_value' className="training-card-duration-text training-card-duration-value">
                                                {duration(data?.duration) || "2 hrs."}
                                            </p>
                                        </div>

                                    </div>

                                </div>


                                <ButtonPrimary
                                    disabled={activeIndex === null}
                                    id={"ADD Training"}
                                    backgroundColor="blue-blue"
                                    title={"ADD Training"}
                                    fullWidth
                                    onClick={() => createPayload(data)}
                                />


                            </div>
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

export default TrainingList