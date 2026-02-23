import { useEffect } from "react";
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Col, Row } from "reactstrap";
import training1 from "../../../../../assets/images/photoshop.jpg";
import { ButtonComponent, Loader } from "../../../../../components";
import TrainingsCard from "../../../../../components/TrainingsCard/TrainingsCard";
import { getTrainingListApi } from "../../../../../services/slices/trainingSlice";
import "./TrainingList.css";
import NoSurveys from "../../../../../components/NoSurveys/NoSurveys";

export default function TrainingList({ skill, setStep }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getTrainingListApi({
      "skill": skill
    }));
  }, [])

  const { getTrainingListData, loading } = useSelector((state) => state.training);

  return (
    <div className="training-list-container" style={{ marginBottom: "8rem" }}>
      <div>
        {loading && <Loader />}

        <p className="label-1 training-list-label">Step 3/3</p>
        <h1 className="header-1 training-list-sub-header">Trainings</h1>
        <Row className="match-height">
          {(getTrainingListData || []).map((data, index) => {
            return (
              <Col sm="12" md="6" lg="4" xl="3" className="mt-2">
                <TrainingsCard
                  title={data?.training_name}
                  image={data?.thumbnail || training1}
                  level={data?.level}
                  buttonText="View Training"
                  key={index}
                  duration={data?.training_duration}
                  onClick={() => navigate(`/training_overview/training?id=${data?.id}`)}
                />
              </Col>
            );
          })}
        </Row>
        {getTrainingListData?.length === 0 && (
          <div className="recommended-projects-no-data-container">
            <NoSurveys text={`No Trainings found for selected skills`} />
          </div>
        )}
      </div>
      <div className="training-bottom">
        <div className="fixed-bottom">
          <div className="p-3">
            <hr className="w-100 my-4" />
            <div className="d-flex justify-content-between send-request-btn">
              <div className="">
                <ButtonComponent
                  name="BACK"
                  onClick={() => setStep(1)}
                  variant="outline-primary"
                  iconBack={<Icon.ArrowLeft className="ficon me-2" size={16} />}
                />

              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
