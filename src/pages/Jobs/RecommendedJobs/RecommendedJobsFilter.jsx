import Accordion from "react-bootstrap/Accordion";
import "./RecommendedJobsFilter.css";
import { RangeSlider } from "rsuite";
import Form from "react-bootstrap/Form";
import { useEffect, useState } from "react";
import _ from "lodash";
import differenceInDays from "date-fns/differenceInDays";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { getDegree } from "../../../services/slices/jobSlice";

export default function RecommendedJobsFilter({ jobsData, setJobsData }) {
  const { max_rec_salary, max_rec_exp, degrees } = useSelector(
    (state) => state.job
  );
  const [minExp, setMinExp] = useState(0);
  const [maxExp, setMaxExp] = useState(max_rec_exp);
  const [minSalary, setMinSalary] = useState(0);
  const [maxSalary, setMaxSalary] = useState(max_rec_salary);
  const [jobType, setJobType] = useState("");
  const [jobFreshness, setJobFreshness] = useState("");
  const [recommededJobs, setRecommendedJobs] = useState(jobsData);
  const [selectedDegrees, setSelectedDegrees] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getDegree());
  }, []);

  useEffect(() => {
    if (max_rec_salary) {
      setMaxSalary(max_rec_salary);
    }
    if (max_rec_exp) {
      setMaxExp(max_rec_exp);
    }
  }, [max_rec_salary, max_rec_exp]);

  useEffect(() => {
    setRecommendedJobs(jobsData);
  }, [jobsData]);

  const filterExp = (min, max) => {
    let tmp = [];
    recommededJobs.forEach((job) => {
      if (
        min <= job.min_relevant_experience &&
        max >= job.min_relevant_experience
      ) {
        tmp.push(job);
      }
    });
    let tmp2 = [];
    tmp.forEach((job) => {
      if (minSalary <= job.min_salary && maxSalary >= job.max_salary) {
        tmp2.push(job);
      }
    });
    tmp2 = _.uniqBy(tmp2, "id");
    let filtered_array = [];
    if (jobType) {
      if (jobType === "All") {
        filtered_array = tmp2;
      } else {
        filtered_array = _.filter(tmp2, { employment_type: jobType });
      }
    } else {
      filtered_array = tmp2;
    }
    let days;
    let res = [];
    if (jobFreshness === "Last 3 Days") {
      days = 3;
    }
    if (jobFreshness === "Last 7 Days") {
      days = 7;
    }
    if (jobFreshness === "Last 15 Days") {
      days = 15;
    }
    if (jobFreshness === "Last 30 Days") {
      days = 30;
    }
    if (jobFreshness === "Last 60 Days") {
      days = 60;
    }
    if (jobFreshness === "Last 90 Days") {
      days = 90;
    }
    if (jobFreshness) {
      filtered_array.forEach((job) => {
        if (differenceInDays(new Date(), new Date(job.create_date)) <= days) {
          res.push(job);
        }
      });
    } else {
      res = filtered_array;
    }

    let allDegree = [];
    let filtered_degree = [];
    if (selectedDegrees.length) {
      res.forEach((rec_job, i) => {
        allDegree.push(...rec_job.degree);
      });
      allDegree.forEach((degree, i) => {
        selectedDegrees.forEach((sel_degree) => {
          if (degree.name === sel_degree) {
            filtered_degree.push(res[i]);
          }
        });
      });
    } else {
      filtered_degree = res;
    }
    setJobsData(filtered_degree);
  };

  const filterSalary = (min, max) => {
    let tmp = [];
    recommededJobs.forEach((job) => {
      if (min <= job.min_salary && max >= job.max_salary) {
        tmp.push(job);
      }
    });
    let tmp2 = [];
    tmp.forEach((job) => {
      if (
        minExp <= job.min_relevant_experience &&
        maxExp >= job.min_relevant_experience
      ) {
        tmp2.push(job);
      }
    });
    tmp2 = _.uniqBy(tmp2, "id");
    let filtered_array = [];
    if (jobType) {
      if (jobType === "All") {
        filtered_array = tmp2;
      } else {
        filtered_array = _.filter(tmp2, { employment_type: jobType });
      }
    } else {
      filtered_array = tmp2;
    }

    let days;
    let res = [];
    if (jobFreshness === "Last 3 Days") {
      days = 3;
    }
    if (jobFreshness === "Last 7 Days") {
      days = 7;
    }
    if (jobFreshness === "Last 15 Days") {
      days = 15;
    }
    if (jobFreshness === "Last 30 Days") {
      days = 30;
    }
    if (jobFreshness === "Last 60 Days") {
      days = 60;
    }
    if (jobFreshness === "Last 90 Days") {
      days = 90;
    }
    if (jobFreshness) {
      filtered_array.forEach((job) => {
        if (differenceInDays(new Date(), new Date(job.create_date)) <= days) {
          res.push(job);
        }
      });
    } else {
      res = filtered_array;
    }
    let allDegree = [];
    let filtered_degree = [];
    if (selectedDegrees.length) {
      res.forEach((rec_job, i) => {
        allDegree.push(...rec_job.degree);
      });
      allDegree.forEach((degree, i) => {
        selectedDegrees.forEach((sel_degree) => {
          if (degree.name === sel_degree) {
            filtered_degree.push(res[i]);
          }
        });
      });
    } else {
      filtered_degree = res;
    }
    setJobsData(filtered_degree);
  };

  const filterJobType = (type) => {
    let filtered_array = [];
    if (type === "All") {
      filtered_array = recommededJobs;
    } else {
      filtered_array = _.filter(recommededJobs, { employment_type: type });
    }
    let tmp = [];
    filtered_array.forEach((job) => {
      if (minSalary <= job.min_salary && maxSalary >= job.max_salary) {
        tmp.push(job);
      }
    });
    let tmp2 = [];
    tmp.forEach((job) => {
      if (
        minExp <= job.min_relevant_experience &&
        maxExp >= job.min_relevant_experience
      ) {
        tmp2.push(job);
      }
    });
    tmp2 = _.uniqBy(tmp2, "id");
    let days;
    let res = [];
    if (jobFreshness === "Last 3 Days") {
      days = 3;
    }
    if (jobFreshness === "Last 7 Days") {
      days = 7;
    }
    if (jobFreshness === "Last 15 Days") {
      days = 15;
    }
    if (jobFreshness === "Last 30 Days") {
      days = 30;
    }
    if (jobFreshness === "Last 60 Days") {
      days = 60;
    }
    if (jobFreshness === "Last 90 Days") {
      days = 90;
    }
    if (jobFreshness) {
      filtered_array.forEach((job) => {
        if (differenceInDays(new Date(), new Date(job.create_date)) <= days) {
          res.push(job);
        }
      });
    } else {
      res = tmp2;
    }
    let allDegree = [];
    let filtered_degree = [];
    if (selectedDegrees.length) {
      res.forEach((rec_job, i) => {
        allDegree.push(...rec_job.degree);
      });
      allDegree.forEach((degree, i) => {
        selectedDegrees.forEach((sel_degree) => {
          if (degree.name === sel_degree) {
            filtered_degree.push(res[i]);
          }
        });
      });
    } else {
      filtered_degree = res;
    }
    setJobsData(filtered_degree);
  };

  const filterByFreshness = (type) => {
    let days;
    let res = [];
    if (type === "Last 3 Days") {
      days = 3;
    }
    if (type === "Last 7 Days") {
      days = 7;
    }
    if (type === "Last 15 Days") {
      days = 15;
    }
    if (type === "Last 30 Days") {
      days = 30;
    }
    if (type === "Last 60 Days") {
      days = 60;
    }
    if (type === "Last 90 Days") {
      days = 90;
    }
    recommededJobs.forEach((job) => {
      if (differenceInDays(new Date(), new Date(job.create_date)) <= days) {
        res.push(job);
      }
    });

    let tmp = [];
    res.forEach((job) => {
      if (
        minExp <= job.min_relevant_experience &&
        maxExp >= job.min_relevant_experience
      ) {
        tmp.push(job);
      }
    });
    let tmp2 = [];
    tmp.forEach((job) => {
      if (minSalary <= job.min_salary && maxSalary >= job.max_salary) {
        tmp2.push(job);
      }
    });
    tmp2 = _.uniqBy(tmp2, "id");
    let filtered_array = [];
    if (jobType) {
      if (jobType === "All") {
        filtered_array = tmp2;
      } else {
        filtered_array = _.filter(tmp2, { employment_type: jobType });
      }
    } else {
      filtered_array = tmp2;
    }
    // setJobsData(filtered_array);
    let allDegree = [];
    let filtered_degree = [];
    if (selectedDegrees.length) {
      filtered_array.forEach((rec_job, i) => {
        allDegree.push(...rec_job.degree);
      });
      allDegree.forEach((degree, i) => {
        selectedDegrees.forEach((sel_degree) => {
          if (degree.name === sel_degree) {
            filtered_degree.push(filtered_array[i]);
          }
        });
      });
    } else {
      filtered_degree = filtered_array;
    }
    setJobsData(filtered_degree);
  };

  const filterEducation = (degrees) => {
    let allDegree = [];
    let filtered_degree = [];
    if (degrees.length) {
      recommededJobs.forEach((rec_job, i) => {
        allDegree.push(...rec_job.degree);
      });
      allDegree.forEach((degree, i) => {
        degrees.forEach((sel_degree) => {
          if (degree.name === sel_degree) {
            filtered_degree.push(recommededJobs[i]);
          }
        });
      });
    } else {
      filtered_degree = recommededJobs;
    }

    let tmp = [];
    filtered_degree.forEach((job) => {
      if (
        minExp <= job.min_relevant_experience &&
        maxExp >= job.min_relevant_experience
      ) {
        tmp.push(job);
      }
    });

    let tmp2 = [];
    tmp.forEach((job) => {
      if (minSalary <= job.min_salary && maxSalary >= job.max_salary) {
        tmp2.push(job);
      }
    });
    tmp2 = _.uniqBy(tmp2, "id");

    let filtered_array = [];
    if (jobType) {
      if (jobType === "All") {
        filtered_array = tmp2;
      } else {
        filtered_array = _.filter(tmp2, { employment_type: jobType });
      }
    } else {
      filtered_array = tmp2;
    }

    let days;
    let res = [];
    if (jobFreshness === "Last 3 Days") {
      days = 3;
    }
    if (jobFreshness === "Last 7 Days") {
      days = 7;
    }
    if (jobFreshness === "Last 15 Days") {
      days = 15;
    }
    if (jobFreshness === "Last 30 Days") {
      days = 30;
    }
    if (jobFreshness === "Last 60 Days") {
      days = 60;
    }
    if (jobFreshness === "Last 90 Days") {
      days = 90;
    }
    if (jobFreshness) {
      filtered_array.forEach((job) => {
        if (differenceInDays(new Date(), new Date(job.create_date)) <= days) {
          res.push(job);
        }
      });
    } else {
      res = filtered_array;
    }
    setJobsData(res);
  };

  return (
    <div className="recommended-jobs-filter-container">
      <div className="recommended-jobs-filter-header-container">
        <h1 className="title-2">Job Filter By</h1>
        <h1
          className="text-2 recommended-jobs-filter-header-filter-text"
          onClick={() => {
            setMinExp(0);
            setMaxExp(max_rec_exp);
            setMinSalary(0);
            setMaxSalary(max_rec_salary);
            setJobType("");
            setJobFreshness("");
            setSelectedDegrees([]);
            setJobsData(jobsData);
          }}
        >
          Reset All
        </h1>
      </div>
      <Accordion defaultActiveKey="0">
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            <span className="text-3">
              <span className="recommended-jobs-filter-selected-entity-title">
                Experience{" "}
              </span>
              <span className="recommended-jobs-filter-selected-entity-container title-6">
                {minExp}-{maxExp} years
              </span>
            </span>
          </Accordion.Header>
          <Accordion.Body>
            <RangeSlider
              max={40}
              defaultValue={[minExp, maxExp]}
              value={[minExp, maxExp]}
              onChange={(data) => {
                filterExp(data[0], data[1]);
                setMinExp(data[0]);
                setMaxExp(data[1]);
              }}
            />
          </Accordion.Body>
        </Accordion.Item>
        <Accordion.Item eventKey="1">
          <Accordion.Header>
            <span className="text-3">
              <span className="recommended-jobs-filter-selected-entity-title">
                Salary{" "}
              </span>
              <span className="recommended-jobs-filter-selected-entity-container title-6">
                ₹{Math.floor(minSalary / 1000)}k - ₹
                {Math.floor(maxSalary / 1000)}k
              </span>
            </span>
          </Accordion.Header>
          <Accordion.Body>
            <RangeSlider
              max={500000}
              defaultValue={[minSalary, maxSalary]}
              value={[minSalary, maxSalary]}
              onChange={(data) => {
                filterSalary(data[0], data[1]);
                setMinSalary(data[0]);
                setMaxSalary(data[1]);
              }}
            />
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="3">
          <Accordion.Header>
            <span className="text-3">
              <span className="recommended-jobs-filter-selected-entity-title">
                Job Type{" "}
              </span>
              {jobType && (
                <span className="recommended-jobs-filter-selected-entity-container title-6">
                  {jobType}
                </span>
              )}
            </span>
          </Accordion.Header>
          <Accordion.Body className="recommended-jobs-filter-tabs">
            <span
              className="recommended-jobs-filter-selected-entity-container title-6"
              onClick={() => {
                filterJobType("Full Time");
                setJobType("Full Time");
              }}
            >
              Full Time
            </span>
            <span
              className="recommended-jobs-filter-selected-entity-container title-6"
              onClick={() => {
                filterJobType("Part Time");
                setJobType("Part Time");
              }}
            >
              Part Time
            </span>
            <span
              className="recommended-jobs-filter-selected-entity-container title-6"
              onClick={() => {
                filterJobType("All");
                setJobType("All");
              }}
            >
              All
            </span>
          </Accordion.Body>
        </Accordion.Item>
        <Accordion.Item eventKey="4">
          <Accordion.Header>
            <span className="text-3">
              <span className="recommended-jobs-filter-selected-entity-title">
                Job Freshness{" "}
              </span>
              {jobFreshness && (
                <span className="recommended-jobs-filter-selected-entity-container title-6">
                  {jobFreshness}
                </span>
              )}
            </span>
          </Accordion.Header>
          <Accordion.Body className="recommended-jobs-filter-tabs">
            <span
              className="recommended-jobs-filter-selected-entity-container title-6"
              onClick={() => {
                filterByFreshness("Last 3 Days");
                setJobFreshness("Last 3 Days");
              }}
            >
              Last 3 Days
            </span>
            <span
              className="recommended-jobs-filter-selected-entity-container title-6"
              onClick={() => {
                filterByFreshness("Last 7 Days");
                setJobFreshness("Last 7 Days");
              }}
            >
              Last 7 Days
            </span>
            <span
              className="recommended-jobs-filter-selected-entity-container title-6"
              onClick={() => {
                filterByFreshness("Last 15 Days");
                setJobFreshness("Last 15 Days");
              }}
            >
              Last 15 Days
            </span>
            <span
              className="recommended-jobs-filter-selected-entity-container title-6"
              onClick={() => {
                filterByFreshness("Last 30 Days");
                setJobFreshness("Last 30 Days");
              }}
            >
              Last 30 Days
            </span>
            <span
              className="recommended-jobs-filter-selected-entity-container title-6"
              onClick={() => {
                filterByFreshness("Last 60 Days");
                setJobFreshness("Last 60 Days");
              }}
            >
              Last 60 Days
            </span>
            <span
              className="recommended-jobs-filter-selected-entity-container title-6"
              onClick={() => {
                filterByFreshness("Last 90 Days");
                setJobFreshness("Last 90 Days");
              }}
            >
              Last 90 Days
            </span>
          </Accordion.Body>
        </Accordion.Item>
        <Accordion.Item eventKey="5">
          <Accordion.Header>
            <span className="text-3">
              <span className="recommended-jobs-filter-selected-entity-title">
                Education{" "}
              </span>
            </span>
          </Accordion.Header>
          <Accordion.Body>
            {degrees.map((degree) => {
              return (
                <Form.Check
                  className="text-medium-bold"
                  type={"checkbox"}
                  id={`default-checkbox`}
                  label={degree.name}
                  style={{ flex: "1" }}
                  onChange={(e) => {
                    setSelectedDegrees((prev) => {
                      let tmp = [...prev];
                      if (e.target.checked) {
                        tmp.push(degree.name);
                        filterEducation(tmp);
                      } else {
                        tmp = tmp.filter((data) => data !== degree.name);
                        filterEducation(tmp);
                      }
                      return tmp;
                    });
                  }}
                />
              );
            })}
          </Accordion.Body>
        </Accordion.Item>
        {/* <Accordion.Item eventKey="6">
          <Accordion.Header>
            <span className="text-3">
              <span className="recommended-jobs-filter-selected-entity-title">
                Industry{" "}
              </span>
            </span>
          </Accordion.Header>
          <Accordion.Body>
            <Form.Check
              className="text-medium-bold"
              type={"checkbox"}
              id={`default-checkbox`}
              label={`T/Computers - Software`}
              style={{ flex: "1" }}
            />
            <Form.Check
              className="text-medium-bold"
              type={"checkbox"}
              id={`default-checkbox`}
              label={`Internet/E-commerce`}
              style={{ flex: "1" }}
            />
            <Form.Check
              className="text-medium-bold"
              type={"checkbox"}
              id={`default-checkbox`}
              label={`Hardware & Networking`}
              style={{ flex: "1" }}
            />
            <Form.Check
              className="text-medium-bold"
              type={"checkbox"}
              id={`default-checkbox`}
              label={`Other`}
              style={{ flex: "1" }}
            />
            <Form.Check
              className="text-medium-bold"
              type={"checkbox"}
              id={`default-checkbox`}
              label={`ITES/BPO`}
              style={{ flex: "1" }}
            />
          </Accordion.Body>
        </Accordion.Item> */}
        {/* <Accordion.Item eventKey="7">
          <Accordion.Header>
            <span className="text-3">
              <span className="recommended-jobs-filter-selected-entity-title">
                Location{" "}
              </span>
            </span>
          </Accordion.Header>
          <Accordion.Body>
            <RangeSlider max={100} defaultValue={[1, 10]} />
          </Accordion.Body>
        </Accordion.Item> */}
        {/* <Accordion.Item eventKey="8">
          <Accordion.Header>
            <span className="text-3">
              <span className="recommended-jobs-filter-selected-entity-title">
                Company Size{" "}
              </span>
            </span>
          </Accordion.Header>
          <Accordion.Body className="recommended-jobs-filter-tabs">
            <span className="recommended-jobs-filter-selected-entity-container title-6">
              1-10
            </span>
            <span className="recommended-jobs-filter-selected-entity-container title-6">
              11-50
            </span>
            <span className="recommended-jobs-filter-selected-entity-container title-6">
              51-200
            </span>
            <span className="recommended-jobs-filter-selected-entity-container title-6">
              201-500
            </span>
            <span className="recommended-jobs-filter-selected-entity-container title-6">
              501-1000
            </span>
            <span className="recommended-jobs-filter-selected-entity-container title-6">
              1001-5000
            </span>
            <span className="recommended-jobs-filter-selected-entity-container title-6">
              5000+
            </span>
          </Accordion.Body>
        </Accordion.Item> */}
      </Accordion>
    </div>
  );
}
