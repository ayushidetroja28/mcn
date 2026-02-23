import CEPCardItem from "../../../components/CEPCardItem/CEPCardItem";
import PerformanceRatings from "../../../components/PerformanceRatings/PerformanceRatings";
import leftArrow from "../../../assets/images/survey/left-arrow-blue.png";
import "./CEPTests.css";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import {
  cleanStates,
  getCEPPerformanceTest,
  getPerformanceTest,
  getTestInstance,
  setQuestionSet,
} from "../../../services/slices/testSlice";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getCEPOverview } from "../../../services/slices/cepSlice";
import { toast } from "react-toastify";

export default function CEPTests() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cep_overview, cepActionRes } = useSelector((state) => state.cep);

  useEffect(() => {
    dispatch(cleanStates());
    dispatch(getCEPOverview());
  }, []);


  const { getPerformanceData } = useSelector((state) => state.test);

  useEffect(() => {
    if (cepActionRes?.cep_plan_id) {
      dispatch(getCEPPerformanceTest({ cep_plan_id: cepActionRes?.cep_plan_id }));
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

  useEffect(() => {
    if (getPerformanceData) {
      setData((p) => {
        let tmp = JSON.parse(JSON.stringify(p));
        tmp[0].value = getPerformanceData?.avg_rating;
        tmp[1].value = getPerformanceData?.highest_rating;
        tmp[2].value = getPerformanceData?.lowest_rating;
        return tmp;
      });
      setData1(getPerformanceData?.total);
      setLast5(getPerformanceData?.last_five_ratings);
    }
  }, [getPerformanceData]);

  const handleTest = (id, testId, status) => {
    if (status === 'pending') {
      navigate("/test/test_instructions/" + testId + "/" + id);
    } else if (status === 'Processing') {
      toast.info("We are evaluating your test!")
      // navigate("/attempted_test")
    } else if (status === 'done') {
      navigate("/attempted_test/results/" + id);
    }
  };

  return (
    <div className="cep-tests-container">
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
            <span className="results-colored-text">Tests</span>
          </div>
        </div>
        <div className="cep-interview-wrapper">
          <h1 className="header-1 training-list-sub-header">Tests</h1>
          {cep_overview && <div className="cep-interview-inner-wrapper">
            <div className="cep-card-item-interview-container">
              {cep_overview.cep_plan[0].cep_resources.tests.resources.map(
                (test, index) => {
                  return (
                    <CEPCardItem
                      key={index}
                      name={test.resource_details.name}
                      date={test.start_date}
                      path="/cep_tests/details"
                      onClick={() =>
                        handleTest(
                          test.resource_activity.id,
                          test.resource_details.id,
                          test.status
                        )
                      }
                    />
                  );
                }
              )}
            </div>
            <PerformanceRatings
              id='your_performance'
              header="Your Performance"
              subHeader="Total Test"
              subHeaderValue={data1}
              data={perdata}
              last5={last5}
            />
          </div>}
        </div>
      </div>
    </div>
  );
}
