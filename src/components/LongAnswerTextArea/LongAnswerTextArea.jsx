import { useEffect, useState } from "react";
import "./LongAnswerTextArea.css";

export default function LongAnswerTextArea(props) {
  const [text, setText] = useState(props.value);
  const limit = 500;

  useEffect(() => {
    setText(props.value);
  }, [props.value]);

  const handleInput = (value) => {
    let tmp = value.split("").slice(0, limit).join("");
    if (!props.timeUpPointer) {
      setText(tmp);
    }
    props.onChange(tmp);
  };

  return (
    <div className="long-answer-text-area-container">
      <textarea
        id='long_answer_textarea'
        value={text}
        className="long-answer-template-textarea text-1"
        cols="30"
        rows="10"
        onChange={(e) => handleInput(e.target.value)}
      ></textarea>
      <div className="long-answer-letter-count-container">
        <h1
          id='text_length' className="label-1 long-answer-letter-count-text">{`${text ? text?.length : 0
            } / ${limit}`}</h1>
      </div>
    </div>
  );
}
