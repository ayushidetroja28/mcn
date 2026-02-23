import CEPCardItem from "../../../components/CEPCardItem/CEPCardItem";
import PerformanceRatings from "../../../components/PerformanceRatings/PerformanceRatings";
import leftArrow from "../../../assets/images/survey/left-arrow-blue.png";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getCEPOverview } from "../../../services/slices/cepSlice";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { performanceAPI } from "../../../services/slices/sessionSlice";

export default function CEPMentoring() {
  const { cep_overview, cepActionRes } = useSelector((state) => state.cep);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getCEPOverview());
  }, []);
  const navigate = useNavigate();

  useEffect(() => {
    if (cepActionRes?.cep_plan_id) {
      dispatch(performanceAPI({ module_name: "mentor", cep_plan_id: cepActionRes?.cep_plan_id }))
    }
  }, [cepActionRes])

  const [perdata, setData] = useState([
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
  ]);
  const [data1, setData1] = useState("");

  const [last5, setLast5] = useState([1, 2, 3, 4, 5]);

  const { performanceData } = useSelector((state) => state.session);

  useEffect(() => {
    if (performanceData) {
      setData((p) => {
        let tmp = JSON.parse(JSON.stringify(p));
        tmp[0].value = performanceData?.avg_rating;
        tmp[1].value = performanceData?.highest_rating;
        tmp[2].value = performanceData?.lowest_rating;
        return tmp;
      });
      setData1(performanceData?.total);
      setLast5(performanceData?.last_five_ratings);
    }
  }, [performanceData]);


  const handleMentoring = (mentoringId, status) => {
    if (status === 'done') {
      navigate(`/mentor/past/details/${mentoringId}`)
    } else if (status === 'accept') {
      navigate(`/mentor/start/${mentoringId}`);
    } else {
      navigate(`/mentor/overview`);
    }
  };
  return (
    <div className="cep-mentoring-container">
      <div className="cep-interview-container">
        <div className="create-survey-layout-header-container view-your-response-layout-header-container">
          <div
            className="results-back-image-container"
          // onClick={() => navigate("/requested_surveys")}
          >
            <img className="results-back-image" src={leftArrow} alt="back" />
          </div>
          <div className="breadcrumb-open-sans">
            Home / Career Enhancement Plan /{" "}
            <span className="results-colored-text">Mentoring Sessions</span>
          </div>
        </div>
        <div className="cep-interview-wrapper">
          <h1 className="header-1 training-list-sub-header">
            Mentoring Sessions
          </h1>
          {cep_overview && (
            <div className="cep-interview-inner-wrapper">
              <div className="cep-card-item-interview-container">
                {cep_overview.cep_plan[0].cep_resources.mentoring_sessions.resources.map(
                  (session, index) => {
                    return (
                      <CEPCardItem
                        key={index}
                        name={
                          session.resource_details.name || "Mentoring session"
                        }
                        date={session.start_date}
                        path="/cep_mentoring/details"
                        onClick={() =>
                          handleMentoring(
                            session.resource_activity.id,
                            session.status
                          )
                        }
                      />
                    );
                  }
                )}
              </div>
              <PerformanceRatings
                header="Your Performance"
                subHeader={`Total Sessions`}
                type={`Mentoring Sassion`}
                subHeaderValue={data1}
                data={perdata}
                last5={last5}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
