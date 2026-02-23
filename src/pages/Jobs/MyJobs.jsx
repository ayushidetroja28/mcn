import { useSelector } from "react-redux";
import { Loader } from "../../components";
import RecommendedJobsCard from "./RecommendedJobs/RecommendedJobsCard";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import {
  cleanJobStates,
  getCreatedJobs,
  setUpdatePointer,
} from "../../services/slices/jobSlice";
import { cleanStates } from "../../services/slices/testSlice";

export default function MyJobs() {
  const dispatch = useDispatch();
  const { createdJobs, loading } = useSelector((state) => state.job);
  useEffect(() => {
    dispatch(getCreatedJobs()).then(() => {
      dispatch(cleanJobStates()).then(() => {
        dispatch(cleanStates()).then(() => {
          dispatch(setUpdatePointer(false));
        });
      });
    });
  }, []);

  return (
    <div className="create-jobs-container">
      <div className="my-jobs-container">
        {loading && <Loader />}
        {!loading &&
          createdJobs?.map((job, index) => {
            return (
              <RecommendedJobsCard
                key={index}
                myJobs
                id={job.id}
                name={job.job_title}
                company={job.company}
                posted={job.create_date}
                experience={job.max_experience}
                salary={`${job.min_salary} - ${job.max_salary}`}
                location={`${JSON.parse(job.location)}`}
                match="65"
              />
            );
          })}
      </div>
    </div>
  );
}
