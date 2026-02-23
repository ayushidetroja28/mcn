import React from 'react';

import passingScore from "../../../assets/images/survey/report@3x.png";
import percentage from "../../../assets/images/survey/sale@3x.png";
import calendar from "../../../assets/images/survey/shape-copy-14@3x.png";
import whiteStar from "../../../assets/images/survey/star@3x.png";
import trophyCup from "../../../assets/images/survey/trophy-cup-silhouette@3x.png";
const CEPStructure1 = ({ data }) => {


  const changeCheckImage = (value) => {
    return value === 0 ? "choose-test-performance-filler" : value >= 100 ? "choose-test-performance-filler-green" : 0 > value < 80 ? "choose-test-performance-filler" : "choose-test-performance-filler";
  }

  const percentageDisplay = (total, completed) => {
    return (Number(completed || 0) * 100) / Number(total || 0);
  }
  return (
    <div className='card-content-main-shadow rounded rounded-2'>
      <div className="take-survey-upper-container results-test-details-container cep-structure-upper-container">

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
          <div className='d-flex gap-2'>
            <div className="past-choose-test-performance-sub-container">
              <div className="choose-test-performance-sub-marks-container">
                <div className="choose-test-performance-filler-track" style={{ width: "50px" }}>
                  <div
                    style={{
                      width: `${percentageDisplay(data?.trainings, data?.c_trainings)}%`,
                    }}
                    className={changeCheckImage(percentageDisplay(data?.trainings, data?.c_trainings) || 0)}
                  ></div>
                </div>
              </div>
            </div>
            <h1 className="text-bold results-candidate-text">
              {data?.c_trainings || 0}/{data?.trainings || 0}
            </h1>
          </div>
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
          <div className='d-flex gap-2'>
            <div className="past-choose-test-performance-sub-container">
              <div className="choose-test-performance-sub-marks-container">
                <div className="choose-test-performance-filler-track" style={{ width: "50px" }}>
                  <div
                    style={{
                      width: `${percentageDisplay(data?.interviews, data?.c_interviews)}%`,
                    }}
                    className={changeCheckImage(percentageDisplay(data?.interviews, data?.c_interviews) || 0)}
                  ></div>
                </div>
              </div>
            </div>
            <h1 className="text-bold results-candidate-text">
              {data?.c_interviews || 0}/{data?.interviews || 0}
            </h1>
          </div>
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
          <div className='d-flex gap-2'>
            <div className="past-choose-test-performance-sub-container">
              <div className="choose-test-performance-sub-marks-container">
                <div className="choose-test-performance-filler-track" style={{ width: "50px" }}>
                  <div
                    style={{
                      width: `${percentageDisplay(data?.tests, data?.c_tests)}%`,
                    }}
                    className={changeCheckImage(percentageDisplay(data?.tests, data?.c_tests) || 0)}
                  ></div>
                </div>
              </div>
            </div>
            <h1 className="text-bold results-candidate-text">
              {data?.c_tests || 0}/{data?.tests || 0}
            </h1>
          </div>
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
          <div className='d-flex gap-2'>
            <div className="past-choose-test-performance-sub-container">
              <div className="choose-test-performance-sub-marks-container">
                <div className="choose-test-performance-filler-track" style={{ width: "50px" }}>
                  <div
                    style={{
                      width: `${percentageDisplay(data?.mentoring_sessions, data?.c_mentoring_sessions)}%`,
                    }}
                    className={changeCheckImage(percentageDisplay(data?.mentoring_sessions, data?.c_mentoring_sessions) || 0)}
                  ></div>
                </div>
              </div>
            </div>
            <h1 className="text-bold results-candidate-text">
              {data?.c_mentoring_sessions || 0}/{data?.mentoring_sessions || 0}
            </h1>
          </div>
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
          <div className='d-flex gap-2'>
            <div className="past-choose-test-performance-sub-container">
              <div className="choose-test-performance-sub-marks-container">
                <div className="choose-test-performance-filler-track" style={{ width: "50px" }}>
                  <div
                    style={{
                      width: `${percentageDisplay(data?.coaching_sessions, data?.c_coaching_sessions)}%`,
                    }}
                    className={changeCheckImage(percentageDisplay(data?.coaching_sessions, data?.c_coaching_sessions) || 0)}
                  ></div>
                </div>
              </div>
            </div>
            <h1 className="text-bold results-candidate-text">
              {data?.c_coaching_sessions || 0}/{data?.coaching_sessions || 0}
            </h1>
          </div>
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
          <div className='d-flex gap-2'>
            <div className="past-choose-test-performance-sub-container">
              <div className="choose-test-performance-sub-marks-container">
                <div className="choose-test-performance-filler-track" style={{ width: "50px" }}>
                  <div
                    style={{
                      width: `${percentageDisplay(data?.projects, data?.c_projects)}%`,
                    }}
                    className={changeCheckImage(percentageDisplay(data?.projects, data?.c_projects) || 0)}
                  ></div>
                </div>
              </div>
            </div>
            <h1 className="text-bold results-candidate-text">
              {data?.c_projects || 0}/{data?.projects || 0}
            </h1>
          </div>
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
          <div className='d-flex gap-2'>
            <div className="past-choose-test-performance-sub-container">
              <div className="choose-test-performance-sub-marks-container">
                <div className="choose-test-performance-filler-track" style={{ width: "50px" }}>
                  <div
                    style={{
                      width: `${percentageDisplay(data?.assignments, data?.c_assignments)}%`,
                    }}
                    className={changeCheckImage(percentageDisplay(data?.assignments, data?.c_assignments) || 0)}
                  ></div>
                </div>
              </div>
            </div>
            <div className="star-image-container">
              <h1 className="text-bold results-candidate-text">
                {data?.c_assignments || 0}/{data?.assignments || 0}
              </h1>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default CEPStructure1