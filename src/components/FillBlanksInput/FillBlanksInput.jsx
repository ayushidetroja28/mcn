import "./FillBlanksInput.css";

export default function FillBlanksInput(props) {
  return (
    <div className="fill-blanks-answer-container">
      <h1
        id='h1_fillblans'
        className={`label-1 fill-blanks-answer-label ${props.disabled ? "disabled" : ""
          } ${!props.response ? "response" : ""}`}
      >
        Answer
      </h1>
      <input
        id='input_fill_blanks'
        value={props.response ? props.response : ""}
        className={`fill-blanks-answer-textfield text-1 ${props.disabled ? "disabled" : ""
          } ${props.response ? "response" : ""}`}
        placeholder="Answer"
        onChange={(e) => props.onChange(e.target.value)}
      />
    </div>
  );
}
