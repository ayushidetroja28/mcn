import { useNavigate, useParams } from "react-router-dom";
import leftArrow from "../../assets/images/survey/left-arrow-blue.png";
import { ButtonPrimary } from "../../components/Buttons/Buttons";
import bookmarkImageFilled from "../../assets/images/survey/bookmark-filled.png";
import bookmarkImage from "../../assets/images/survey/bookmark-blue.png";
import greenCheck from "../../assets/images/survey/green-check.png";
import orangeCheck from "../../assets/images/survey/checked.png";
import greyCheck from "../../assets/images/survey/grey-check.png";
import parse from "html-react-parser";
import JobsSuggetionsContainer from "../../components/JobsSuggetionsContainer/JobsSuggetionsContainer";
import JobsConfirmationModal from "../../components/JobsConfirmationModal/JobsConfirmationModal";
import {
  applyToJob,
  getJobDetail,
  getProfileMatchPerAPI,
  saveJob,
  setMatchCandidateFilter,
  unSaveJob,
} from "../../services/slices/jobSlice";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import differenceInDays from "date-fns/differenceInDays";
import { useEffect, useState } from "react";
import { ButtonComponent, Loader } from "../../components";
import ConfirmationModal from "../../components/Modal/ConfirmationModal";
import { Badge } from "reactstrap";

export default function ViewJob(props) {
  const { jobDetail, loading, getProfileMatchPerData } = useSelector((state) => state.job);
  const [loader, setLoader] = useState(false);
  const [modal, setModal] = useState(false);
  const [dataLoaded, setDataLoaded] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();

  const handleClick = (id) => {
    setLoader(true);
    dispatch(applyToJob({ job_id: id })).then(() => {
      setModal(true);
      setLoader(false);
    });
  };
  const handleSaveJob = (id) => {
    if (props.saved) {
      dispatch(saveJob(id));
    } else {
      dispatch(unSaveJob(id));
    }
  };

  useEffect(() => {
    if (id) {
      dispatch(getJobDetail(id)).then(() => {
        setDataLoaded(true);
      });
    }
  }, []);
  useEffect(() => {
    if (jobDetail?.id) {
      let payload = {
        skill: jobDetail?.skill,
        location: JSON.parse(jobDetail?.location),
        relevant_experience: jobDetail?.min_relevant_experience,
        education: jobDetail?.degree,
      }
      // let payload = {
      //   "skill": [{ "id": "1", "name": "IS-IS", "level": 1 }],
      //   "location": "New Delhi",
      //   "relevant_experience": 1,
      //   "education": [
      //     {
      //       "id": 11,
      //       "name": "B.Tech/B.E.",
      //     },
      //     {
      //       "id": 6,
      //       "name": "MCA"
      //     },
      //     {
      //       "id": 13,
      //       "name": "BCA"
      //     }
      //   ]
      // }
      dispatch(getProfileMatchPerAPI(payload));
    }
  }, [jobDetail]);

  const changeCheckImage = (key, value) => {
    if (key === "skill_match_percentage") {
      return value === 0 ? greyCheck : 0 > value < 70 ? orangeCheck : value === 70 ? greenCheck : greyCheck;
    } else if (key === "city_match_percentage") {
      return value === 0 ? greyCheck : value === 5 ? orangeCheck : value === 10 ? greenCheck : greyCheck;
    } else if (key === "experience_match_percentage") {
      return value === 0 ? greyCheck : value === 5 ? orangeCheck : value === 10 ? greenCheck : greyCheck;
    } else if (key === "education_match_percentage") {
      return value === 0 ? greyCheck : value === 5 ? orangeCheck : value === 10 ? greenCheck : greyCheck;
    } else if (key === "total_match_percentage") {
      return value === 0 ? "choose-test-performance-filler" : value >= 80 ? "choose-test-performance-filler-green" : 0 > value < 80 ? "choose-test-performance-filler" : "choose-test-performance-filler";
    }
  }


  return (
    <div className="view-job-container">
      {
        <ConfirmationModal
          modal={modal}
          setModal={() => {
            navigate("/jobs_applied");
          }}
          text={`Successfully applied to ${jobDetail?.company} as ${jobDetail?.job_title}`}
        />
      }
      {dataLoaded ? (
        <>
          <div className="create-survey-layout-header-container view-your-response-layout-header-container">
            <div
              className="results-back-image-container"
              onClick={() => navigate("/my_jobs")}
            >
              <img className="results-back-image" src={leftArrow} alt="back" />
            </div>
            <div className="breadcrumb-open-sans">
              Home / Job Search /{" "}
              <span className="results-colored-text">
                {jobDetail?.job_title}
              </span>
            </div>
          </div>
          {/* <JobsConfirmationModal modal={true} setModal={() => {}}/> */}
          <div className="view-job-wrapper">
            <div className="recommended-jobs-card-container">
              <div className="recommended-jobs-card-header-container">
                <div className="recommended-jobs-card-header-sub-wrapper view-jobs-card-header-sub-wrapper">
                  <div className="d-flex justify-content-between w-100">
                    <div className="view-jobs-header-text-container">
                      <div className="recommended-jobs-card-day-posted view-jobs-card-day-posted">
                        <h1 className="header-3 view-jobs-card-day-posted-header">
                          {jobDetail?.job_title}
                        </h1>
                        <h1 className="text-3">
                          POSTED{" "}
                          {differenceInDays(
                            new Date(),
                            new Date(jobDetail?.create_date)
                          ) === 0
                            ? "Today"
                            : `${differenceInDays(
                              new Date(),
                              new Date(jobDetail?.create_date)
                            )} DAYS AGO`}
                        </h1>
                      </div>
                      <h1 className="text-3">{jobDetail?.company}</h1>
                    </div>
                    {props.recruiter && <div className="mb-auto">
                      <ButtonComponent name={"Match Candidates"}
                        size="sm"
                        variant="outline-primary"
                        onClick={() => {
                          dispatch(setMatchCandidateFilter(null));
                          navigate("/match_candidate/" + id)
                        }} />
                    </div>}
                  </div>
                  {!props.recruiter && (
                    <div className="recommended-jobs-card-lower-right-container">
                      <div
                        className="recommended-jobs-card-lower-right-wrapper"
                        onClick={() => handleSaveJob(jobDetail)}
                      >
                        <img
                          src={
                            props.saved ? bookmarkImageFilled : bookmarkImage
                          }
                          alt="bookmark"
                          className="recommended-jobs-card-bookmark-image"
                        />
                        <h1 className="btn-text-2">
                          {props.saved ? "SAVED" : "SAVE"}
                        </h1>
                      </div>

                      <ButtonPrimary
                        title="Apply Now"
                        backgroundColor="blue-blue"
                        onClick={() => handleClick(jobDetail?.id)}
                      />
                    </div>
                  )}
                </div>
              </div>
              <div className="recommended-jobs-card-middle-container">
                <div className="recommended-jobs-card-details-container">
                  <h1 className="text-3 recommended-jobs-card-detail-header">
                    Total Experience
                  </h1>
                  <h1 className="header-5">
                    {jobDetail?.min_relevant_experience} years
                  </h1>
                </div>
                <div className="recommended-jobs-card-details-container">
                  <h1 className="text-3 recommended-jobs-card-detail-header">
                    Salary
                  </h1>
                  <h1 className="header-5">
                    {jobDetail?.min_salary + " - " + jobDetail?.max_salary} P.A.
                  </h1>
                </div>
                <div className="recommended-jobs-card-details-container">
                  <h1 className="text-3 recommended-jobs-card-detail-header">
                    Location
                  </h1>
                  <div className="d-flex gap-1 mt-1">
                    {JSON.parse(jobDetail?.location)?.map((item) => <Badge pill color="success">{item || ""}</Badge>)}
                  </div>
                </div>
              </div>
              <div className="take-survey-company-wrapper view-job-company-wrapper">
                <p className="text-very-tiny-bold take-survey-company-text test-result-company-text">
                  Skills Required
                </p>
                <div className="take-survey-skills-container">
                  {jobDetail?.skill.map((skill, index) => {
                    return (
                      <div
                        className="take-survey-skill-wrapper text-3"
                        key={index}
                      >
                        {skill.name}
                      </div>
                    );
                  })}
                  {/* <div className="take-survey-skill-wrapper text-3">Wireframe</div>
              <div className="take-survey-skill-wrapper text-3">Prototype</div>
              <div className="take-survey-skill-wrapper text-3">
                Illustrator
              </div>
              <div className="take-survey-skill-wrapper text-3">
                Low fidelity wireframe
              </div>
              <div className="take-survey-skill-wrapper text-3">
                User Experience Design
              </div> */}
                </div>
              </div>
              <div className="view-jobs-profile-match-container">
                <div className="view-job-profile-match-wrapper">
                  <div className="view-jobs-profile-match-text-container">
                    Profile Match
                  </div>
                  <div className="view-job-profile-match-sub-wrapper">
                    <div className="view-job-profile-match-sub-wrapper">
                      <img
                        src={changeCheckImage("skill_match_percentage", getProfileMatchPerData?.skill_match_percentage || 0)}
                        alt="check"
                        className="view-jobs-profile-match-check"
                      />
                      <h1 className="label-1">Keyskills</h1>
                    </div>
                    <div className="view-job-profile-match-sub-wrapper">
                      <img
                        src={changeCheckImage("city_match_percentage", getProfileMatchPerData?.city_match_percentage || 0)}
                        alt="check"
                        className="view-jobs-profile-match-check"
                      />
                      <h1 className="label-1">Location</h1>
                    </div>
                    <div className="view-job-profile-match-sub-wrapper">
                      <img
                        src={changeCheckImage("experience_match_percentage", getProfileMatchPerData?.experience_match_percentage || 0)}
                        alt="check"
                        className="view-jobs-profile-match-check"
                      />
                      <h1 className="label-1">Experience</h1>
                    </div>
                    <div className="view-job-profile-match-sub-wrapper">
                      <img
                        src={changeCheckImage("education_match_percentage", getProfileMatchPerData?.education_match_percentage || 0)}
                        alt="check"
                        className="view-jobs-profile-match-check"
                      />
                      <h1 className="label-1">Education</h1>
                    </div>
                  </div>
                </div>
                <div
                  className={`recommened-jobs-card-lower-left-container view-jobs-card-lower-left-container`}
                >
                  <h1 className="text-3 recommended-jobs-card-loqwer-left-text">
                    Profile Match Average
                  </h1>
                  <div className="past-choose-test-performance-sub-container">
                    <div className="choose-test-performance-sub-marks-container">
                      <div className="choose-test-performance-filler-track">
                        <div
                          style={{
                            width: `${getProfileMatchPerData?.total_match_percentage}%`,
                          }}
                          className={changeCheckImage("total_match_percentage", getProfileMatchPerData?.total_match_percentage || 0)}
                        ></div>
                      </div>
                      <h1 className="text-2 choose-test-performance-sub-container-score recommended-jobs-card-percentage">
                        {getProfileMatchPerData?.total_match_percentage}%
                      </h1>
                    </div>
                  </div>
                </div>
              </div>
              <div className="view-jobs-profile-match-job-description-container">
                <div className="view-project-materials-wrapper view-jobs-materials-wrapper">
                  <h1 className="header-4 view-project-header-margin">
                    Job Description
                  </h1>
                  <div className="view-project-materails-list-container">
                    {parse(jobDetail?.job_description)}
                  </div>
                </div>
              </div>

              <div className="view-jobs-profile-match-job-description-container">
                <div className="view-project-materials-wrapper view-jobs-materials-wrapper">
                  <h1 className="header-4 view-project-header-margin">
                    Job Details
                  </h1>
                  <div className="view-job-details-wrapper-container">
                    <div className="view-job-details-wrapper">
                      <h1 className="breadcrumb-open-sans">Role</h1>
                      {jobDetail?.job_role.role.map((role, index) => {
                        return (
                          <h1
                            key={index}
                            className="view-job-detail-entity text-1bbb"
                          >
                            {role.name}
                          </h1>
                        );
                      })}
                    </div>
                    {/* <div className="view-job-details-wrapper">
                      <h1 className="breadcrumb-open-sans">Industry</h1>
                      <h1 className="view-job-detail-entity text-1bbb">
                        {jobDetail?.industry}
                      </h1>
                    </div> */}
                    <div className="view-job-details-wrapper">
                      <h1 className="breadcrumb-open-sans"> Employment Type</h1>
                      <h1 className="view-job-detail-entity text-1bbb">
                        {jobDetail?.employment_type}
                      </h1>
                    </div>
                  </div>
                </div>
              </div>

              <div className="view-jobs-profile-match-job-description-container">
                <div className="view-project-materials-wrapper view-jobs-materials-wrapper">
                  <h1 className="header-4 view-project-header-margin">
                    About Company
                  </h1>
                  <div className="view-project-materails-list-container">
                    {parse(jobDetail?.about)}
                  </div>
                </div>
              </div>
            </div>
            {/* <div className="view-job-suggestion-container">
              <div className="view-jobs-similar-jobs-container">
                <div className="view-jobs-similar-jobs-header-container">
                  <h1 className="header-3">Similar Jobs</h1>
                  <h1 className="text-1 view-jobs-similar-jobs-link-text">
                    View all
                  </h1>
                </div>
                <JobsSuggetionsContainer />
              </div>
              <div className="view-jobs-similar-jobs-container">
                <div className="view-jobs-similar-jobs-header-container">
                  <h1 className="header-3">Jobs from same company</h1>
                  <h1 className="text-1 view-jobs-similar-jobs-link-text">
                    View all
                  </h1>
                </div>
                <JobsSuggetionsContainer />
              </div>
            </div> */}
          </div>
        </>
      ) : (
        <Loader />
      )}
    </div>
  );
}
