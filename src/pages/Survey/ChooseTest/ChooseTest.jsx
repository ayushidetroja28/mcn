import Preference from "../../../components/Preference/Preference";
import "./ChooseTest.css";
import thumbsUpImage from "../../../assets/images/survey/chef-1@3x.png";
import skillImage from "../../../assets/images/survey/settings-1@3x.png";
import { useEffect, useState } from "react";
import SurveyFooter from "../../../components/SurveyFooter/SurveyFooter";
import { useNavigate } from "react-router-dom";
import PerformanceRatings from "../../../components/PerformanceRatings/PerformanceRatings";
import { useDispatch } from "react-redux";
import { getPerformanceTest } from "../../../services/slices/testSlice";
import { useSelector } from "react-redux";
import LevelBasedModal from "./LevelBasedModal";

export default function ChooseTest() {
  const [preference, setPreference] = useState("");
  let navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal, setModal] = useState(false);
  const handleClick = (preference) => {
    setPreference(preference);
    if (preference === 'skill') {
      setModal(true);
    }
  };

  const { getPerformanceData } = useSelector((state) => state.test);
  console.log("------getPerformanceData-------", getPerformanceData);
  useEffect(() => {
    dispatch(getPerformanceTest());
  }, [])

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

  const handleNext = () => {
    if (preference === "skill") {
      navigate("/test/choose_skill");
    } else {
      navigate("/test/recommended_test");
    }
  };

  const submitJOB = (value) => {
    setModal(false);
    localStorage.setItem("level_based", value)
    navigate("/test/choose_skill");
  }

  return (
    <div className="choose-test-container">
      {modal && <LevelBasedModal modal={modal} submitJOB={submitJOB} />}
      <div className="choose-test-wrapper">
        <h1 className="text-3 choose-test-wrapper-text">STEP 1/2</h1>
        <h1 className="header-1">Hey, pick the type of challenge for today</h1>
        <div className="choose-text-preference-container">
          <div className="choose-text-preference-wrapper">
            <Preference
              id='skill'
              name="skill"
              title="SKILL BASED TEST"
              image={skillImage}
              selected={preference === "skill"}
              onClick={handleClick}
            />
            <Preference
              id='recommended'
              name="recommended"
              title="RECOMMENDED TEST"
              image={thumbsUpImage}
              selected={preference === "recommended"}
              onClick={handleClick}
            />
          </div>
          <PerformanceRatings
            id='your_performance'
            header="Your Performance"
            subHeader="Total Test"
            subHeaderValue={data1}
            data={perdata}
            last5={last5}
          />
        </div>
      </div>
      <SurveyFooter
        id='btn_next'
        title="next"
        backgroundColor="blue-blue"
        disabled={!preference}
        onClick={handleNext}
      />
    </div>
  );
}
