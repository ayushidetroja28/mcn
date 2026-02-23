import { useState } from "react";
import AnswerBlock from "../../../components/AnswerBlock/AnswerBlock";
import { useNavigate } from "react-router-dom";
import rightArrow from "../../../assets/images/survey/right-arrow.png";
import {
  ButtonSecondary,
  ButtonSecondaryOutlined,
} from "../../../components/Buttons/Buttons";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { ButtonComponent, Loader } from "../../../components";
import * as Icon from "react-feather";
import { useDispatch } from "react-redux";
import { setUltimateGoalState } from "../../../services/slices/cepSlice";

export default function CEPUltimateGoal() {
  const { aspired_positions, ultimate_goal } = useSelector(
    (state) => state.cep
  );
  const [ultimateGoal, setUltimateGoal] = useState(ultimate_goal);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    setUltimateGoal(ultimate_goal);
  }, []);

  return (
    <div className="cep-ultimate-goal-container cep-career-goals-container">
      {!aspired_positions && <Loader />}
      <div>
        <h1 className="text-tiny-semi-normal cep-career-goals-step-text">
          STEP 2/3
        </h1>
        <h1 className="header-1">Ultimate Goal</h1>
        <div className="cep-career-goals-lower-container">
          <h1 className="text-2a cep-career-goal-question">
            Choose your Ultimate Goal<span className="cep_mandatory_asterix">*</span>
          </h1>
          {aspired_positions && (
            <div className="cep-choose-short-term-goal-option-container">
              {aspired_positions.ultimate?.map((goal, index) => {
                return (
                  <AnswerBlock
                    key={index}
                    index={index}
                    option={goal.aspire_position_name}
                    onClick={(index) => setUltimateGoal([index])}
                    selected={ultimateGoal.includes(index)}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
      <div className="cep-career-goals-button-container">
        <div className="question-container-footer w-100">
          <div className="question-next-button-container cep-career-goals-button-container gap-1">
            <ButtonComponent
              name="BACK"
              size="md"
              backgroundColor="blue-blue"
              variant="outline-primary"
              iconBack={<Icon.ArrowLeft className="ficon me-2" size={16} />}
              onClick={() =>
                dispatch(setUltimateGoalState(ultimateGoal)).then(() =>
                  navigate("/cep_career_goals")
                )
              }
            />
            <ButtonComponent
              size="md"
              disabled={ultimateGoal.length === 0}
              backgroundColor="blue-blue"
              name={"NEXT"}
              iconFront={<Icon.ArrowRight className="ficon ms-3" size={16} />}
              onClick={() => {
                dispatch(setUltimateGoalState(ultimateGoal)).then(() => {
                  navigate("/cep_time_commitment");
                });
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
