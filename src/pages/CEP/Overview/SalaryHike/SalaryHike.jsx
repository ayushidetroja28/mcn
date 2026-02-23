import hike from "../../../../assets/images/survey/undraw-investment-data-yfvt@3x.png";
import "./SalaryHike.css";

export default function SalaryHike(props) {
  return (
    <div className="salary-hike-container">
      <h1 className="header-1a">Salary Hike</h1>
      <div className="salary-hike-card-container">
        <div className="cep-skills-covered-chart-container">
          <h1 className="btn-text-1">Expected Salary Hike</h1>
          <h1 className="header-1 salary-hike-text">
            {props.hike ? props.hike : "63"}%
          </h1>
        </div>
        <div className="salary-hike-image-container">
          <img src={hike} alt="hike" className="salary-hike-image" />
        </div>
      </div>
    </div>
  );
}
