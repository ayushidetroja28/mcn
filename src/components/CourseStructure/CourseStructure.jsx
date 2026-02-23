import courseDuration from "../../assets/images/survey/course-duration.png";
import courseRank from "../../assets/images/survey/course-rank.png";
import courseStudents from "../../assets/images/survey/manager@3x.png";
import courseType from "../../assets/images/survey/course-type.png";
import "./CourseStructure.css";

export default function CourseStructure({ getSingleTrainingData }) {
  return (
    <div className="course-structure-container">
      <h1 className="header-4 course-structure-header">COURSE STRUCTURE</h1>
      <div className="course-structure-attributes">
        <div className="course-structure-attribute-sub-container">
          <div className="course-structure-image-wrapper">
            <img
              src={courseDuration}
              alt="duration"
              className="course-structure-image"
            />
          </div>
          <div className="course-structure-attributes-sub-container">
            <h1 className="course-structure-attribute-header text-1c">
              Course Duration
            </h1>
            <h1 className="course-structure-attribute-data title-7">{getSingleTrainingData?.training_duration?.split(":")?.[0] && getSingleTrainingData?.training_duration?.split(":")?.[0] + "hrs"} {getSingleTrainingData?.training_duration?.split(":")?.[1] ? getSingleTrainingData?.training_duration?.split(":")?.[1] + "min" : "-"}</h1>
          </div>
        </div>
        <div className="course-structure-attribute-sub-container">
          <div className="course-structure-image-wrapper">
            <img
              src={courseType}
              alt="duration"
              className="course-structure-image"
            />
          </div>
          <div className="course-structure-attributes-sub-container">
            <h1 className="course-structure-attribute-header text-1c">
              Course Type
            </h1>
            <h1 className="course-structure-attribute-data title-7">
              {"Video"}
            </h1>
          </div>
        </div>
        <div className="course-structure-attribute-sub-container">
          <div className="course-structure-image-wrapper">
            <img
              src={courseStudents}
              alt="duration"
              className="course-structure-image"
            />
          </div>
          <div className="course-structure-attributes-sub-container">
            <h1 className="course-structure-attribute-header text-1c">
              Students attended this course
            </h1>
            <h1 className="course-structure-attribute-data title-7">{getSingleTrainingData?.completed_count || 0}</h1>
          </div>
        </div>
        <div className="course-structure-attribute-sub-container">
          <div className="course-structure-image-wrapper">
            <img
              src={courseRank}
              alt="duration"
              className="course-structure-image"
            />
          </div>
          <div className="course-structure-attributes-sub-container">
            <h1 className="course-structure-attribute-header text-1c">
              Course Level
            </h1>
            <h1 className="course-structure-attribute-data title-7">
              {getSingleTrainingData?.level}
            </h1>
          </div>
        </div>
        {/* <div className="course-structure-divider"></div>
        <div className="course-structure-rating-container">
          <h1 className="label-1 course-structure-rating-text">Ratings</h1>
          <div className="choose-test-performance-sub-container">
            <h1 className="text-3 choose-test-performance-sub-container-header">
              Avg. Rating
            </h1>
            <div className="choose-test-performance-sub-marks-container">
              <div className="choose-test-performance-filler-track">
                <div
                  style={{ width: `80%` }}
                  className="choose-test-performance-filler"
                ></div>
              </div>
              <h1 className="text-2 choose-test-performance-sub-container-score">
                4.0
              </h1>
            </div>
          </div>
          <div className="choose-test-performance-sub-container">
            <h1 className="text-3 choose-test-performance-sub-container-header">
              Highest Ratings
            </h1>
            <div className="choose-test-performance-sub-marks-container">
              <div className="choose-test-performance-filler-track">
                <div
                  style={{ width: `60%` }}
                  className="choose-test-performance-filler"
                ></div>
              </div>
              <h1 className="text-2 choose-test-performance-sub-container-score">
                3.2
              </h1>
            </div>
          </div>
          <div className="choose-test-performance-sub-container">
            <h1 className="text-3 choose-test-performance-sub-container-header">
              Lowest Ratings
            </h1>
            <div className="choose-test-performance-sub-marks-container">
              <div className="choose-test-performance-filler-track">
                <div
                  style={{ width: `70%` }}
                  className="choose-test-performance-filler"
                ></div>
              </div>
              <h1 className="text-2 choose-test-performance-sub-container-score">
                3.6
              </h1>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
}
