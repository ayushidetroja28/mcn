import * as Icon from "react-feather";
import { useNavigate } from "react-router-dom";
import thumbsUpImage from "../../../../../assets/images/survey/chef-1@3x.png";
import skillImage from "../../../../../assets/images/survey/settings-1@3x.png";
import { ButtonComponent } from "../../../../../components";
import Preference from "../../../../../components/Preference/Preference";
import "./ChooseTraining.css";

export default function ChooseTraining({ setPreference, preference, setStep }) {
  let navigate = useNavigate();

  const handleClick = (preference) => {
    setPreference(preference);
  };

  const handleNext = () => {
    if (preference === "skill") {
      setStep(1);
      // navigate("/training_overview/skill_tree");
    } else {
      //   navigate("/test/recommended_test");
    }
  };

  return (
    <div className="choose-training-container">
      <div className="survey-layout-outlet-container">
        <div className="choose-test-wrapper choose-training-wrapper">
          <h1 className="text-3 choose-test-wrapper-text">STEP 1/3</h1>
          <h1 className="header-1">Hey, pick the type of challenge for today</h1>
          <div className="choose-text-preference-container">
            <div className="choose-text-preference-wrapper">
              <Preference
                name="skill"
                title="SKILL BASED TRAININGS"
                image={skillImage}
                selected={preference === "skill"}
                onClick={handleClick}
              />
              <Preference
                name="recommended"
                title="RECOMMENDED TRAININGS"
                image={thumbsUpImage}
                selected={preference === "recommended"}
                onClick={handleClick}
              />
            </div>
          </div>
        </div>

        <div className="training-bottom">
          <div className="fixed-bottom">
            <div className="p-3">
              <hr className="w-100 my-4" />
              <div className="d-flex justify-content-between send-request-btn">
                <div className="">
                  <ButtonComponent
                    disabled={!preference}
                    onClick={handleNext}
                    className={`rounded-1 px-3 py-2 enable ms-4`}
                    name={`NEXT`}
                    iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
