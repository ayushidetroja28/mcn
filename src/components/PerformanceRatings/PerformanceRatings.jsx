export default function PerformanceRatings(props) {
  const getColorObect = (rating) => {
    if (rating == 5) return { backgroundColor: "#8cc040" };
    if (rating >= 4 && rating < 5) return { backgroundColor: "#f4c92e" };
    if (rating >= 3 && rating < 4) return { backgroundColor: "#ff9700" };
    if (rating >= 2 && rating < 3) return { backgroundColor: "#e23531" };
    if (rating >= 1 && rating < 2) return { backgroundColor: "#dc5748" };
    if (rating === 0) return { backgroundColor: "#dc5748" };
  };
  return (
    <div className="performance-ratings-container">
      <div className="choose-test-your-performance-container">
        <h1 id={`performance_header`} className="text-2b choose-test-your-performance-header">
          {props.header}
        </h1>
        <h1 className="text-3 choose-test-your-performance-desc" id={`performance_subheader`}>
          {props.subHeader} ({props.subHeaderValue || 0})
        </h1>
        {props.data.map((obj, index) => {
          return (
            <div className="choose-test-performance-sub-container" key={index}>
              <h1 id={`performance_h1_${obj.name}`} className="text-3 choose-test-performance-sub-container-header">
                {obj.name}
              </h1>
              <div className="choose-test-performance-sub-marks-container">
                <div
                  className={`choose-test-performance-filler-track ${props.project
                    ? "choose-test-performance-filler-track-project"
                    : ""
                    }`}
                >
                  <div
                    id={`performance_value_${(obj.value / 5) * 100}%`}
                    style={{ width: `${(obj.value / 5) * 100}%` }}
                    className="choose-test-performance-filler"
                  ></div>
                </div>
                <h1 id={`performance_${obj.value.toString().slice(0, 4)}`} className="text-2 choose-test-performance-sub-container-score">
                  {obj.value.toString().slice(0, 4)}
                </h1>
              </div>
            </div>
          );
        })}

        <div className="choose-test-performance-sub-container">
          <h1 className="text-3 choose-test-performance-sub-container-header">
            Last 5 {props?.type || ""}
          </h1>
          <div className="choose-test-performance-sub-marks-container">
            {props?.last5?.map((rating, index) => {
              return (
                <div
                  key={index}
                  style={getColorObect(rating)}
                  className="last-test-marker last-test-marker-1"
                ></div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
