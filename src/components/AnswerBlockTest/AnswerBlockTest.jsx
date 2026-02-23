import "./AnswerBlockTest.css";
import checkIcon from "../../assets/images/survey/check-copy-6@3x.png";
import { Col } from "reactstrap";

export default function AnswerBlockTest(props) {
  return (
    <Col lg="9" md="12" sm="12">
      <div
        className={`answer-block-test-container h-100 ${props.disabled ? "disabled" : ""} ${props.selected ? "selected" : ""
          }`}
        onClick={() => props.onClick(props.index)}
      >
        {props.selected && (
          <img
            id='check_ison'
            className="answer-block-check-icon"
            src={checkIcon}
            alt="check icon"
          />
        )}
        <div className="answer-block-header-container">
          <h1 id='option' className="text-1 answer-block-text">{props.option}</h1>
        </div>
      </div>
    </Col>
  );
}
