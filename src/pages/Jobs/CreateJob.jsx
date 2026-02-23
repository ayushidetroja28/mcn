import { useEffect, useState } from "react";
// import "./createSurvey.css";
import { Form, Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { ButtonComponent, Loader } from "../../components";
import { jobInfoValues } from "../../constants/InitialValues";
import { softSkillAPI } from "../../services/slices/authSlice";
import {
  getDegree,
  getDomains,
  getJobDetail,
  postJob,
  removeJobDetail,
  setJobNameCompanyExpSalary,
  updateJob
} from "../../services/slices/jobSlice";
import { getAllSkillAPI } from "../../services/slices/profileSlice";
import { jobInfoValidation } from "../../validations/Validations";
import CreateJobMain from "./CreateUpdateJob/CreateJobMain";
import JobResponsibilities from "./CreateUpdateJob/JobResponsibilites";
import JobAboutCompany from "./CreateUpdateJob/JobAboutCompany";
import JobAddActivity from "./JobAddActivity";
import JobDetails from "./CreateUpdateJob/JobDetails";
import { cleanStates } from "../../services/slices/testSlice";
import { toast } from "react-toastify";
import { Button } from "reactstrap";


export default function CreateJob() {
  const {
    jobDetail, loading
  } = useSelector((state) => state.job);
  const [load, setLoad] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { id } = useParams();
  const [values, setValues] = useState(jobInfoValues);
  const currentValidationSchema = jobInfoValidation;

  useEffect(() => {
    dispatch(removeJobDetail());
    if (id) {
      dispatch(getJobDetail(id))
    }
  }, [id])

  useEffect(() => {
    dispatch(getAllSkillAPI());
    dispatch(softSkillAPI());
    dispatch(getDomains());
    dispatch(getDegree())
  }, [])

  useEffect(() => {
    if (jobDetail) {
      let data = { ...values };
      data.job_title = jobDetail?.job_title || "";
      data.company = jobDetail?.company || "";
      data.min_experience = jobDetail?.min_experience || "";
      data.max_experience = jobDetail?.max_experience || "";
      data.min_relevant_experience = jobDetail?.min_relevant_experience || "";
      data.max_relevant_experience = jobDetail?.max_relevant_experience || "";
      data.salary_type = jobDetail?.salary_type || false;
      data.min_salary = jobDetail?.min_salary || "";
      data.max_salary = jobDetail?.max_salary || "";
      data.domain = jobDetail?.domain || [];
      data.job_role = jobDetail?.job_role?.role || [];
      data.degree = jobDetail?.degree || [];
      data.responsibilities = jobDetail?.job_role?.responsibilities || "";
      data.job_description = jobDetail?.job_description || "";
      data.job_type = jobDetail?.job_type || "";
      data.positions = jobDetail?.no_of_positions || "";
      data.employment_type = jobDetail?.employment_type || "";
      data.notice_period = jobDetail?.notice_period || "";
      data.location = jobDetail?.location ? JSON.parse(jobDetail?.location) : "";
      data.expiry_date = jobDetail?.expiry_date || "";
      data.about = jobDetail?.about || "";
      data.job_activity = jobDetail?.activities ? JSON.parse(jobDetail?.activities) : [];
      data.softskills = jobDetail?.softskills || [];
      data.skill = jobDetail?.skill || [];
      setValues(data);

    }
  }, [jobDetail])


  function handleSubmit(values, actions) {
    console.log("-----------ddd--------------", values);
    handleNext(values);
    actions.setSubmitting(false);
  }

  function handleNext(values) {

    let payload = {};

    payload.job_title = values?.job_title || "";
    payload.company = values?.company || "";
    payload.min_experience = values?.min_experience || "";
    payload.max_experience = values?.max_experience || "";
    payload.min_relevant_experience = values?.min_relevant_experience || "";
    payload.max_relevant_experience = values?.max_relevant_experience || "";
    payload.salary_type = values?.salary_type || false;
    payload.min_salary = values?.min_salary || "";
    payload.max_salary = values?.max_salary || "";
    payload.domain = values?.domain || [];
    payload.job_role = {
      "responsibilities": values?.responsibilities || "",
      "role": values?.job_role || []
    };
    payload.degree = values?.degree || [];
    payload.job_description = values?.job_description || "";
    payload.job_type = values?.job_type || "";
    payload.positions = values?.positions || "";
    payload.employment_type = values?.employment_type || "";
    payload.notice_period = values?.notice_period || "";
    payload.location = values?.location || "";
    payload.expiry_date = values?.expiry_date || "";
    payload.about = values?.about || "";
    payload.activities = values?.job_activity || [];
    payload.softskills = values?.softskills || [];
    payload.skill = values?.skill || [];

    if (id) {
      payload.id = id;
      dispatch(updateJob(payload)).then((res) => {
        if (res?.data?.statusCode === 200) {
          dispatch(removeJobDetail()).then(() => {
            navigate("/my_jobs");
          });
        } else {
          toast.error("Error!")
        }
        console.log("-------------", res);

      });
    } else {
      dispatch(postJob(payload)).then((res) => {
        if (res?.data?.statusCode === 200) {
          dispatch(removeJobDetail()).then(() => {
            navigate("/my_jobs");
          });
        } else {
          toast.error("Error!")
        }
      });
    }
  }

  const createJobActivity = () => {
    let data = {
      "job_title": "Software Engineer 2",
      "company": "Oracle",
      "min_experience": "2",
      "max_experience": "5",
      "min_relevant_experience": "2",
      "max_relevant_experience": "5",
      "salary_type": true,
      "min_salary": 2800000,
      "max_salary": 3499996,
      "domain": [
        {
          "id": 9,
          "name": "AI & Machine Learning"
        }
      ],
      "buy_out": 1,
      "job_role": {
        "responsibilities": "Good",
        "role": [
          { "id": 34, "name": 'Game Developer' }]
      },
      "degree": [
        {
          "id": 11,
          "name": "B.Tech/B.E.",
        }
      ],
      "responsibilities": "",
      "job_description": "Good",
      "job_type": "remote",
      "positions": "2",
      "employment_type": "Full Time",
      "notice_period": 30,
      "location": [
        "Pune"
      ],
      "expiry_date": "2025-08-02",
      "about": "Good",
      "activities": [
        {
          "activityId": 57,
          "name": "Machine Learning",
          "resourceStatus": "pending",
          "type": "tests"
        },
        {
          "activityId": 8,
          "name": "skills enhnacemnet project",
          "resourceStatus": "pending",
          "type": "projects"
        },
        {
          "activityId": 411,
          "name": "AI Interview",
          "resourceStatus": "pending",
          "type": "interviews",
          "interview_type": "ai_interview",
          "skill": [
            {
              "id": 303,
              "name": "K-Means Clustering",
              "level": 1
            }
          ]
        },
        {
          "activityId": 586,
          "name": "Custom Interview",
          "type": "interviews",
          "resourceStatus": "pending",
          "interview_type": "normal"
        }
      ],
      "softskills": [
        {
          "id": 1,
          "name": "Communication"
        }
      ],
      "skill": [
        {
          "id": 303,
          "name": "K-Means Clustering",
          "level": 1
        },
        {
          "id": 355,
          "name": "Hierarchical Clustering",
          "level": 1
        },
        {
          "id": 356,
          "name": "DBSCAN",
          "level": 1
        }
      ]
    }
    dispatch(postJob(data));

  }

  return (
    <div className="create-jobs-container">
      {loading && <Loader />}
      {/* <Button onClick={() => createJobActivity()}>CREATE JOB</Button> */}

      <div className="">
        <div style={{ padding: "50px 40px 0 40px" }}>
          <Formik
            initialValues={values}
            validationSchema={currentValidationSchema}
            validateOnMount
            enableReinitialize
            onSubmit={handleSubmit}
          >
            {(formik) => {
              const {
                handleChange,
                values,
                errors,
                touched,
                isSubmitting,
                setFieldValue,
              } = formik;

              const isError = (name) => {
                return errors[name] && touched[name]
                  ? "error-border"
                  : "valid-border";
              };

              const props = {
                values,
                errors,
                touched,
                handleChange,
                isError,
                setFieldValue,
                formik,
              };

              // console.log("------errors------", errors);
              console.log("------values--------", values);


              return (
                <Form>
                  <CreateJobMain  {...props} />
                  <JobResponsibilities {...props} />
                  <JobDetails {...props} />
                  <JobAboutCompany {...props} />
                  <JobAddActivity {...props} />
                  <div className="d-flex justify-content-start align-items-start send-request-btn py-3">
                    <div className="d-flex flex-wrap gap-2">

                      <ButtonComponent
                        id={`profile_SAVE_DATA_btn`}
                        disabled={isSubmitting}
                        type="submit"
                        className={`rounded-1 enable`}
                        name={id ? "UPDATE JOB" : "POST JOB"}

                      />
                    </div>
                  </div>

                </Form>
              );
            }}
          </Formik>
        </div>

      </div>
    </div>
  );
}
