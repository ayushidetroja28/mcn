import passingScore from "../../../../assets/images/survey/report@3x.png";
import percentage from "../../../../assets/images/survey/sale@3x.png";
import calendar from "../../../../assets/images/survey/shape-copy-14@3x.png";
import whiteStar from "../../../../assets/images/survey/star@3x.png";
import trophyCup from "../../../../assets/images/survey/trophy-cup-silhouette@3x.png";
import "./CEPStructure.css";

export default function CEPStructure(props) {
  return (
    <div className="cep-structure-container">
      {props.showButton && <h1 className="header-1a">CEP Structure</h1>}
      <div className="cep-structure-card">
        <div className="results-wrapper-right-container cep-structure-card-inner-wrapper">
          <div className="take-survey-upper-container results-test-details-container cep-structure-upper-container">
            {!props.showButton && (
              <>
                {" "}
                <div className="results-candidate-details-item">
                  <div className="results-candidate-details-image-wrapper">
                    <h1 className="header-2 results-candidate-text">
                      Recommendations
                    </h1>
                  </div>
                </div>
                <div className="results-candidate-details-divider"></div>
              </>
            )}
            <div className="results-candidate-details-item">
              <div className="results-candidate-details-image-wrapper">
                <div className="results-candidate-details-image-container cep-structure-details-image-container">
                  <img
                    className="results-candidate-details-image cep-structure-details-image"
                    src={trophyCup}
                    alt=""
                  />
                </div>
                <h1 className="text-1a results-candidate-text">Trainings</h1>
              </div>
              <h1 className="text-bold results-candidate-text">
                {props.trainingsCount}
              </h1>
            </div>
            <div className="results-candidate-details-divider"></div>
            <div className="results-candidate-details-item">
              <div className="results-candidate-details-image-wrapper">
                <div className="results-candidate-details-image-container1 results-candidate-details-image-container cep-structure-details-image-container">
                  <img
                    className="results-candidate-details-image cep-structure-details-image"
                    src={passingScore}
                    alt=""
                  />
                </div>
                <h1 className="text-1a results-candidate-text">Interviews</h1>
              </div>
              <h1 className="text-bold results-candidate-text">
                {props.interviewsCount}
              </h1>
            </div>
            <div className="results-candidate-details-divider"></div>
            <div className="results-candidate-details-item">
              <div className="results-candidate-details-image-wrapper">
                <div className="results-candidate-details-image-container2 results-candidate-details-image-container cep-structure-details-image-container">
                  <img
                    className="results-candidate-details-image cep-structure-details-image"
                    src={percentage}
                    alt=""
                  />
                </div>
                <h1 className="text-1a results-candidate-text">Tests</h1>
              </div>
              <h1 className="text-bold results-candidate-text">
                {props.testsCount}
              </h1>
            </div>
            <div className="results-candidate-details-divider"></div>
            <div className="results-candidate-details-item">
              <div className="results-candidate-details-image-wrapper">
                <div className="results-candidate-details-image-container3 results-candidate-details-image-container cep-structure-details-image-container">
                  <img
                    className="results-candidate-details-image cep-structure-details-image"
                    src={calendar}
                    alt=""
                  />
                </div>
                <h1 className="text-1a results-candidate-text">
                  Mentoring Sessions
                </h1>
              </div>
              <h1 className="text-bold results-candidate-text">
                {props.mentoringsCount}
              </h1>
            </div>
            <div className="results-candidate-details-divider"></div>
            <div className="results-candidate-details-item">
              <div className="results-candidate-details-image-wrapper">
                <div className="results-candidate-details-image-container4 results-candidate-details-image-container cep-structure-details-image-container">
                  <img
                    className="results-candidate-details-image cep-structure-details-image"
                    src={whiteStar}
                    alt=""
                  />
                </div>
                <h1 className="text-1a results-candidate-text">
                  Coaching Sessions
                </h1>
              </div>
              <h1 className="text-bold results-candidate-text">
                {props.coachingsCount}
              </h1>
            </div>
            <div className="results-candidate-details-divider"></div>
            <div className="results-candidate-details-item">
              <div className="results-candidate-details-image-wrapper">
                <div className="results-candidate-details-image-container5 results-candidate-details-image-container cep-structure-details-image-container">
                  <img
                    className="results-candidate-details-image cep-structure-details-image"
                    src={percentage}
                    alt=""
                  />
                </div>
                <h1 className="text-1a results-candidate-text">Projects</h1>
              </div>
              <h1 className="text-bold results-candidate-text">
                {props.projectsCount}
              </h1>
            </div>
            <div className="results-candidate-details-divider"></div>
            <div className="results-candidate-details-item">
              <div className="results-candidate-details-image-wrapper">
                <div className="results-candidate-details-image-container6 results-candidate-details-image-container cep-structure-details-image-container">
                  <img
                    className="results-candidate-details-image cep-structure-details-image"
                    src={passingScore}
                    alt=""
                  />
                </div>
                <h1 className="text-1a results-candidate-text">Assignments</h1>
              </div>
              <div className="star-image-container">
                <h1 className="text-bold results-candidate-text">
                  {props.assignmentsCount}
                </h1>
              </div>
            </div>
           
          </div>
          {props.showButton && (
              <div className="cep-structure-button-container">
                <h1 className="btn-text-1 cep-structure-button-text">CAREER ENHANCEMENT ACTIVITIES</h1>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
