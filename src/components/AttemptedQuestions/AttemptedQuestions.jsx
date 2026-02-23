import { useSelector } from "react-redux";
import "./AttemptedQuestions.css";
import { useEffect, useState } from "react";

export default function AttemptedQuestion(props) {
  const { totalQuestions, reviewData } = useSelector((state) => state.test);
  const [reviewCountArray, setCountArray] = useState([]);
  let countArray = Array(props.survey ? props.questionCount : totalQuestions).fill("");

  useEffect(() => {
    if (totalQuestions) {
      if (reviewData) {
        let a = [];
        for (let i = 0; i < props.form?.length; i++) {
          if (reviewData === "attempted") {
            if (props.form[i].response) {
              a.push(i);
            }
          } else if (reviewData === "not_attempted") {
            if (!props.form[i].response && !props.form[i].notFetched) {
              a.push(i);
            }
          } else if (reviewData === "flagged") {
            if (props.form[i].flagged) {
              a.push(i);
            }
          }
        };
        for (let i = 0; i < totalQuestions; i++) {
          if (i >= props.form?.length) {
            a.push(i);
          }
        }

        setCountArray(a);
      }
    }

  }, [totalQuestions])

  return (
    <div className={`attemplted-question-container ${props.survey ? "attemplted-question-container-survey" : ""}`}>
      <div>
        <h1 className="header-6 attemplted-question-header" id='AttemptedQuestion'>
          {props.survey ? "Questions Responded" : "Attempted Question"}
        </h1>
        <div className="attempted-question-divider"></div>
        <div className="attempted-question-button-container">
          {!reviewData ? countArray.map((item, index) => {
            return (
              <div
                id={`attemped_${index + 1}`}
                className={`attempted-question-button btn-text-3 ${props.form[index]?.response ? "responded" : "no-response"
                  } ${props.form[index] && props.form[index]?.visited
                    ? "visited"
                    : ""
                  } ${props.form[index]?.flagged ? "flagged" : ""}
                  ${props.currentQuestion === index ? "active-question" : ""}
                  ${props.attemptedQuestion > index ? "visited" : ""}
                `}
                key={index}
                onClick={() => props.onClick(index)}
              >
                {index + 1}
              </div>
            );
          }) :
            reviewCountArray?.map((item, index) => {
              return (
                <div
                  id={`attemped_${item + 1}`}
                  className={`attempted-question-button btn-text-3 ${props.form[item]?.response ? "responded" : "no-response"
                    } ${props.form[item] && props.form[item]?.visited
                      ? "visited"
                      : ""
                    } ${props.form[item]?.flagged ? "flagged" : ""}
                  ${props.currentQuestion === item ? "active-question" : ""}
                  ${props.attemptedQuestion > item ? "visited" : ""}
                `}
                  key={item}
                  onClick={() => props.onClick(item)}
                >
                  {item + 1}
                </div>
              );
            })}
        </div>
      </div>
      {props.showInstructions && (
        <div
          className="attempted-question-instructions-container"
          onClick={() => props.openInstructions()}
        >
          <h1 id="instructions" className="title-7 attempted-question-instructions-text">
            instructions
          </h1>
        </div>
      )}
    </div>
  );
}

// ${
//   props.questionCount - 1 === props.attemptedQuestion
//     ? "last"
//     : ""
// }
