import { TagsInput } from "react-tag-input-component";
import { useEffect, useState } from "react";
import _ from "lodash";

export default function RecommendedJobsHeader({
  recommededJobs,
  jobsData,
  setJobsData,
}) {
  const [jobTitle, setJobTitle] = useState([]);
  const [location, setLocation] = useState([]);

  useEffect(() => {
    if (jobTitle.length) {
      filterTitle(jobTitle);
    } else {
      setJobsData(recommededJobs);
    }
  }, [jobTitle]);

  useEffect(() => {
    if (location.length) {
      filterLocation(location);
    } else {
      setJobsData(recommededJobs);
    }
  }, [location]);

  const filterTitle = (data) => {
    let filtered = [];
    recommededJobs.forEach((rec_job, i) => {
      data.forEach((filter_job) => {
        if (
          rec_job.job_title.toLowerCase().includes(filter_job.toLowerCase())
        ) {
          filtered.push(recommededJobs[i]);
        }
      });
    });
    let unique = _.uniqBy(filtered, "id")
    setJobsData(unique);
  };

  const filterLocation = (data) => {
    let filtered = [];
    recommededJobs.forEach((rec_job, i) => {
      data.forEach((filter_job) => {
        if (
          JSON.parse(rec_job.location).toLowerCase().includes(filter_job.toLowerCase())
        ) {
          filtered.push(recommededJobs[i]);
        }
      });
    });
    let unique = _.uniqBy(filtered, "id")
    setJobsData(unique);
  }

  return (
    <div className="recommended-jobs-header-container">
      <div className="recommended-jobs-selectors-container">
        <div className="home-drop-down-wrapper job-title-drop-down-wrapper">
          <p className="text-1bb recommended-jobs-selector-title">Job Title</p>
          <TagsInput
            value={jobTitle}
            onChange={setJobTitle}
            name="job_title"
            placeHolder={jobTitle.length ? "" : "Enter Job Title"}
          />
        </div>
        <div className="home-drop-down-wrapper job-title-drop-down-wrapper">
          <p className="text-1bb recommended-jobs-selector-title">Location</p>
          <TagsInput
            value={location}
            onChange={setLocation}
            name="job_location"
            placeHolder={location.length ? "" : "Enter Job Location"}
          />
        </div>
      </div>
    </div>
  );
}
