import "./InputAnswer.css";

export default function InputAnswer(props) {
  const getColumns = (questionType) => {
    if (questionType === "short_answer") {
      return 60;
    }
    if (questionType === "long_answer" || questionType === "Long Answer") {
      return 70;
    }
    if (questionType === "Coding") {
      return 80;
    }
  };

  const getRows = (questionType) => {
    if (questionType === "short_answer") {
      return 5;
    }
    if (questionType === "long_answer" || questionType === "Long Answer") {
      return 8;
    }
    if (questionType === "Coding") {
      return 15;
    }
  };

  return (
    <div className="input-answer-container">
      <h1
        className={`label-1 input-answer-label ${
          props.disabled ? "disabled" : ""
        } ${!props.response ? "response" : ""}`}
      >
        Your Answer
      </h1>
      <textarea
        value={props.response}
        className={`input-answer-textfield text-1 ${
          props.disabled ? "disabled" : ""
        } ${props.response ? "response" : ""}`}
        cols={getColumns(props.questionType)}
        rows={getRows(props.questionType)}
        placeholder="Your Answer..."
        onChange={(e) => props.onChange(e.target.value)}
      ></textarea>
    </div>
  );
}
