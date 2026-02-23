import training1 from "../../../assets/images/photoshop.jpg";
import training2 from "../../../assets/images/Photoshop-1.webp";
import training3 from "../../../assets/images/photoshop-3.jpg";
import PerformanceRatings from "../../../components/PerformanceRatings/PerformanceRatings";
import TrainingsCard from "../../../components/TrainingsCard/TrainingsCard";
import "./CompletedTrainings.css";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getTrainingOperationApi } from "../../../services/slices/trainingSlice";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Loader } from "../../../components";
import { Button, Col, Row } from "reactstrap";
import NoData from "../../../components/NoData/NoData";
import CertificateModal from "./CertificateModal";
import { ButtonPrimary } from "../../../components/Buttons/Buttons";

export default function CompletedTrainings() {
  let data = [
    {
      name: "Avg. Rating",
      value: 4,
    },
    {
      name: "Highest Rating",
      value: 3.2,
    },
    {
      name: "Lowest Rating",
      value: 3.6,
    },
  ];

  let data1 = {
    totalTest: 10,
  };

  let data2 = {
    last5: [1, 2, 3, 4, 5],
  };

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getTrainingOperationApi("done"));
  }, []);

  const { getTrainingOperationData, loading } = useSelector(
    (state) => state.training
  );
  const { candidateProfileData } = useSelector(
    (state) => state.auth
  );

  const [modal, setModal] = useState(false);
  const [name, setName] = useState('');
  const [trainingName, setTrainingName] = useState('');

  useEffect(() => {
    if (candidateProfileData) {
      setName(candidateProfileData?.first_name + " " + candidateProfileData?.last_name)
    }
  }, [candidateProfileData])

  return (
    <div className="completed-trainings-container">
      {loading && <Loader />}
      {modal && <CertificateModal modal={modal} setModal={setModal} name={name} trainingName={trainingName} />}
      <div className="d-flex justify-content-between">
        <h1 className="header-1 training-list-sub-header">Completed Trainings</h1>

        {/* <ButtonPrimary
          id={'Meeting'}
          backgroundColor="blue-blue"
          title={'Meeting'}
          fullWidth
          onClick={() => navigate("/meeting")}
        /> */}
      </div>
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
                    buttonText="View Certificate"
                    key={index}
                    status={data?.status}
                    // duration={data?.training_duration}
                    onClickCard={() => navigate(`/trainings_in_progress/resume?id=${data?.id}`)}
                    onClick={() => { setTrainingName(data?.training_name); setModal(true) }}
                  />
                </Col>
              );
            })}
          </Row>
          {getTrainingOperationData?.length === 0 && (
            <div className="recommended-projects-no-data-container">
              <NoData message={"You do not have any Completed Training"} />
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
