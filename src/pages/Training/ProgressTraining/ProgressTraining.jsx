import PerformanceRatings from "../../../components/PerformanceRatings/PerformanceRatings";
import TrainingsCard from "../../../components/TrainingsCard/TrainingsCard";
import training1 from "../../../assets/images/photoshop.jpg";
import training2 from "../../../assets/images/Photoshop-1.webp";
import training3 from "../../../assets/images/photoshop-3.jpg";
import "./ProgressTraining.css";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getTrainingOperationApi } from "../../../services/slices/trainingSlice";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { Col, Row } from "reactstrap";
import NoData from "../../../components/NoData/NoData";

export default function ProgressTraining() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getTrainingOperationApi("ongoing"));
  }, []);

  const { getTrainingOperationData, loading } = useSelector(
    (state) => state.training
  );

  return (
    <div className="progress-training-container">
      <h1 className="header-1 training-list-sub-header">
        Trainings In Progress
      </h1>
      <div className="training-list-lower-container">
        <div className="recommended-trainings-trainings-card-container">
          <Row className="match-height">
            {(getTrainingOperationData || []).map((data, index) => {
              return (
                <Col
                  sm="12"
                  md="12"
                  lg="6"
                  xl={getTrainingOperationData?.length === 2 ? "6" : 4}
                  className="mt-2"
                >
                  <TrainingsCard
                    title={data?.training_name}
                    image={data?.thumbnail || training1}
                    level={data?.level}
                    buttonText="Resume Training"
                    key={index}
                    duration={data?.training_duration}
                    onClick={() =>
                      navigate(`/trainings_in_progress/resume?id=${data?.id}`)
                    }
                  />
                </Col>
              );
            })}
          </Row>
          {getTrainingOperationData?.length === 0 && (
            <div className="recommended-projects-no-data-container">
              <NoData message={"You do not have any Inprogress Training"} />
            </div>
          )}
        </div>
        {/* <div className="d-flex justify-content-end align-content-end mt-2">
          <PerformanceRatings
            header="Trainings"
            subHeader="Total Trainings"
            subHeaderValue={data1.totalTest}
            data={data}
          // last5={data2}
          />
        </div> */}
      </div>
    </div>
  );
}
