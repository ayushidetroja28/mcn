import { useSelector } from "react-redux";
import RecommendedJobsCard from "./RecommendedJobs/RecommendedJobsCard";
import RecommendedJobsFilter from "./RecommendedJobs/RecommendedJobsFilter";
import RecommendedJobsHeader from "./RecommendedJobs/RecommendedJobsHeader";
import RecommendedJobsSort from "./RecommendedJobs/RecommendedJobsSort";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { getRecommendedJobs } from "../../services/slices/jobSlice";
import { Loader } from "../../components";
import NoSurveys from "../../components/NoSurveys/NoSurveys";

export default function RecommendedJobs() {
  const { loading, recommededJobs } = useSelector((state) => state.job);
  const [jobsData, setJobsData] = useState(
    recommededJobs ? recommededJobs : []
  );
  const [data, setData] = useState(recommededJobs ? recommededJobs : []);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getRecommendedJobs());
  }, []);

  useEffect(() => {
    if (recommededJobs.length) {
      setJobsData(recommededJobs);
      // setData(recommededJobs);
    }
  }, [recommededJobs]);

  useEffect(() => {
    setData(jobsData);
  }, [jobsData]);

  return (
    <>
      {recommededJobs?.length !== 0 ? (
        <div className="recommended-jobs-container recommended-jobs-container-main">
          <div className="recommended-jobs-wrapper">
            <RecommendedJobsHeader
              recommededJobs={recommededJobs}
              jobsData={jobsData}
              setJobsData={setJobsData}
            />
            <RecommendedJobsSort data={data} setData={setData} />
            {!loading ? (
              <div className="recommeded-jobs-inner-wrapper">
                {data?.map((job, index) => {
                  return (
                    <RecommendedJobsCard
                      key={index}
                      id={job.id}
                      name={job.job_title}
                      company={job.company}
                      posted={job.create_date}
                      experience={
                        job.min_relevant_experience +
                        " - " +
                        job.max_relevant_experience
                      }
                      salary={job.min_salary + " - " + job.max_salary}
                      location={JSON.parse(job.location)}
                      match={job.job_matching_percentage}
                    />
                  );
                })}
              </div>
            ) : (
              <Loader />
            )}
          </div>
          <RecommendedJobsFilter
            // recommededJobs={jobsData}
            jobsData={jobsData}
            setJobsData={setData}
          />
        </div>
      ) : (
        <div className="recommended-projects-no-data-container">
          <NoSurveys text={`No Recommended jobs`} />
        </div>
      )}
    </>
  );
}
