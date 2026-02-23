import { useNavigate } from "react-router-dom";
import bookmarkImage from "../../../assets/images/survey/bookmark-blue.png";
import bookmarkImageFilled from "../../../assets/images/survey/bookmark-filled.png";
import {
  ButtonPrimary,
  ButtonPrimaryOutlined,
  ButtonSecondary,
} from "../../../components/Buttons/Buttons";
import { useDispatch } from "react-redux";
import {
  cleanJobStates,
  deleteJob,
  getCreatedJobs,
  getJobDetail,
  getSavedJobs,
  saveJob,
  setUpdatePointer,
  unSaveJob,
} from "../../../services/slices/jobSlice";
import differenceInDays from "date-fns/differenceInDays";
import { cleanStates } from "../../../services/slices/testSlice";
import { useEffect } from "react";

export default function RecommendedJobsCard({
  id,
  name,
  company,
  posted,
  experience,
  salary,
  location,
  match,
  saved,
  myJobs,
  applied,
}) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleClick = (id) => {
    navigate(
      `/${applied ? "jobs_applied" : saved ? "jobs_saved" : "jobs_recommended"
      }/view_details/${id}`
    );
  };
  const handleEdit = (id) => {
    dispatch(getJobDetail(id)).then(() => {
      navigate(`/update_job/${id}`);
      dispatch(setUpdatePointer(true));
    });
  };
  const handleView = (id) => {
    dispatch(getJobDetail(id)).then(() => {
      navigate(`/my_jobs/view_job/${id}`);
      dispatch(setUpdatePointer(true));
    });
  };
  const handleDelete = (id) => {
    dispatch(deleteJob(id)).then(() => {
      dispatch(getCreatedJobs())
        .then(() => {
          dispatch(cleanJobStates()).then(() => {
            dispatch(cleanStates()).then(() => {
              dispatch(setUpdatePointer(false));
            });
          });
        })
        .then(() => {
          navigate(`/my_jobs`);
        });
    });
  };
  const handleSaveJob = (id) => {
    if (saved) {
      dispatch(
        unSaveJob({
          job_id: id,
          saved: 0,
        })
      ).then(() => {
        dispatch(getSavedJobs()).then(() => {
          navigate(`/jobs_saved`);
        });
      });
    } else {
      dispatch(
        saveJob({
          job_id: id,
          saved: 1,
        })
      );
    }
  };

  return (
    <div className="recommended-jobs-card-container">
      <div className="recommended-jobs-card-header-container">
        <div className="recommended-jobs-card-header-wrapper">
          <h1 className="header-3">{name}</h1>
          <h1 className="text-3">{company}</h1>
        </div>
        <div className="recommended-jobs-card-day-posted">
          <h1 className="text-3">
            {differenceInDays(new Date(), new Date(posted)) === 0
              ? "Today"
              : `${differenceInDays(new Date(), new Date(posted))} DAYS AGO`}
          </h1>
        </div>
      </div>
      <div className="recommended-jobs-card-middle-container">
        <div className="recommended-jobs-card-details-container">
          <h1 className="text-3 recommended-jobs-card-detail-header">
            Total Experience
          </h1>
          <h1 className="header-5">{experience} years</h1>
        </div>
        <div className="recommended-jobs-card-details-container">
          <h1 className="text-3 recommended-jobs-card-detail-header">Salary</h1>
          <h1 className="header-5">{salary} P.A.</h1>
        </div>
        <div className="recommended-jobs-card-details-container">
          <h1 className="text-3 recommended-jobs-card-detail-header">
            Location
          </h1>
          <h1 className="header-5">{location}</h1>
        </div>
      </div>
      {!myJobs && (
        <div className="recommended-jobs-card-lower-container">
          <div
            className={`recommened-jobs-card-lower-left-container recommened-jobs-card-lower-left-${applied ? "applied" : ""
              }-container`}
          >
            <h1 className="text-3 recommended-jobs-card-loqwer-left-text">
              Profile Match
            </h1>
            <div className="past-choose-test-performance-sub-container">
              <div className="choose-test-performance-sub-marks-container">
                <div className="choose-test-performance-filler-track">
                  <div
                    style={{
                      width: `${match}%`,
                    }}
                    className="choose-test-performance-filler"
                  ></div>
                </div>
                <h1 className="text-2 choose-test-performance-sub-container-score recommended-jobs-card-percentage">
                  {match}%
                </h1>
              </div>
            </div>
          </div>
          <div className="recommended-jobs-card-lower-right-container">
            {!applied && (
              <div
                className="recommended-jobs-card-lower-right-wrapper"
                onClick={() => handleSaveJob(id)}
              >
                <img
                  src={saved ? bookmarkImageFilled : bookmarkImage}
                  alt="bookmark"
                  className="recommended-jobs-card-bookmark-image"
                />
                <h1 className="btn-text-2">{saved ? "SAVED" : "SAVE"}</h1>
              </div>
            )}
            <ButtonPrimary
              title="View Details"
              backgroundColor="blue-blue"
              onClick={() => handleClick(id)}
            />
          </div>
        </div>
      )}
      {myJobs && (
        <div className="recommended-jobs-card-button-container">
          <ButtonPrimary
            title="view"
            backgroundColor="blue-blue"
            onClick={() => handleView(id)}
          />
          <ButtonPrimaryOutlined
            title="Edit"
            backgroundColor="blue-blue"
            onClick={() => handleEdit(id)}
          />
          <ButtonPrimary
            title="Delete"
            backgroundColor="blue-blue"
            onClick={() => handleDelete(id)}
          />
        </div>
      )}
    </div>
  );
}
