import "./NumberAnswer.css";

export default function NumberAnswer(props) {
  let arr = new Array(10).fill("");
  let arr2 = new Array(5).fill("");

  return (
    <div
      className={`number-answer-container ${props.disabled ? "disabled" : ""}`}
    >
      <table className="number-rating-table">
        <tbody>
          <tr className="number-rating-table-row">
            {arr.map((item, index) => {
              return (
                <td
                  className={`number-rating-table-data title-3 ${
                    props.response?.includes(index) ? "selected" : ""
                  }`}
                  key={index}
                  onClick={() => props.onClick(index)}
                >
                  {index + 1}
                </td>
              );
            })}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
