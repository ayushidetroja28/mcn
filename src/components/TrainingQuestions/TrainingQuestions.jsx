import { ButtonSecondary } from "../Buttons/Buttons";
import "./TrainingQuestions.css";

export default function TrainingQuestions(props) {
  return (
    <div className="training-questions-container">
      <h1 className="text-2b training-question-description">
        If you have any any questions or doubts regarding this training or
        chapter, feel free to talk to the mentor. Mentor you clear your doubts
        and will help you throught the training. So hurry up and schedule
        session with the Mentor.
      </h1>
      <div className="training-questions-button-container">
        <ButtonSecondary
          title="SCHEDULE Session with Mentor"
          backgroundColor="blue-blue"
          onClick={props.onClick}
        />
      </div>
    </div>
  );
}
