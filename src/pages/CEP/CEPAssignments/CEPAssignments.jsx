import CEPCardItem from "../../../components/CEPCardItem/CEPCardItem";
import PerformanceRatings from "../../../components/PerformanceRatings/PerformanceRatings";
import leftArrow from "../../../assets/images/survey/left-arrow-blue.png";
import { useSelector } from "react-redux";
import "./CEPAssignments.css";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Loader } from "../../../components";
import {
  getAssignmentDetails,
  getAssignmentInstance,
  setAssignmentDuration,
} from "../../../services/slices/assignmentSlice";
import { getCEPOverview } from "../../../services/slices/cepSlice";
import { toast } from "react-toastify";
import { getProjectAssignmentOverviewCEP } from "../../../services/slices/projectSlice";

export default function CEPAssignments() {
  const { cep_overview, cepActionRes } = useSelector((state) => state.cep);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    dispatch(getCEPOverview());
  }, []);

  const { overviewPerformance } = useSelector((state) => state.project);

  useEffect(() => {
    if (cepActionRes?.cep_plan_id) {
      dispatch(getProjectAssignmentOverviewCEP({ url: '/assignment-overview', cep_plan_id: cepActionRes?.cep_plan_id }))
    }
  }, [cepActionRes])

  const [data, setData] = useState([
    {
      name: "Avg. Rating",
      value: 4,
    },
    {
      name: "Highest Rating",
      value: 3.2,
    },
    {
      name: "Lowest Rating",
      value: 3.6,
    },
  ]);

  const [data1, setData1] = useState("");

  const [last5, setLast5] = useState([1, 2, 3, 4, 5]);

  useEffect(() => {
    if (overviewPerformance) {
      setData((p) => {
        let tmp = JSON.parse(JSON.stringify(p));
        tmp[0].value = overviewPerformance?.performance?.avg_rating;
        tmp[1].value = overviewPerformance?.performance?.highest_rating;
        tmp[2].value = overviewPerformance?.performance?.lowest_rating;
        return tmp;
      });
      setData1(overviewPerformance?.performance?.total_projects);
      setLast5(overviewPerformance?.performance?.last_five_projects_ratings);
    }
  }, [overviewPerformance]);

  const handleAssignment = (id, assignmentId, status) => {
    setLoading(true);
    if (status === "pending") {
      dispatch(getAssignmentDetails(assignmentId)).then((res) => {
        if (assignmentId && id) {
          navigate(`/my_assignments/view_assignment/${assignmentId}/${id}`);
        } else {
          toast.error("Assignment id or instance id missing!")
        }
      });
    } else if (status === 'Ongoing') {
      dispatch(getAssignmentInstance(id)).then((res) => {
        if (assignmentId && id) {
          navigate(`/my_assignments/view_assignment/submit/${assignmentId}/${id}`);
        } else {
          toast.error("Assignment id or instance id missing!")
        }
      });
    } else if (status === 'Done') {
      if (id) {
        navigate(`/my_assignments/past_submitted_assignment/${id}`);
      } else {
        toast.error("Assignment id or instance id missing!")
      }
    }
  };

  return (
    <div className="cep-assignments-container">
      {loading && <Loader />}
      <div className="cep-interview-container">
        <div className="create-survey-layout-header-container view-your-response-layout-header-container">
          <div
            className="results-back-image-container"
          // onClick={() => navigate("/requested_surveys")}
          >
            <img className="results-back-image" src={leftArrow} alt="back" />
          </div>
          <div className="breadcrumb-open-sans">
            Home / Career Enhancement Plan /{" "}
            <span className="results-colored-text">Assignments</span>
          </div>
        </div>
        <div className="cep-interview-wrapper">
          <h1 className="header-1 training-list-sub-header">Assignments</h1>
          {cep_overview && (
            <div className="cep-interview-inner-wrapper">
              <div className="cep-card-item-interview-container">
                {cep_overview.cep_plan[0].cep_resources.assignments.resources.map(
                  (assignment, index) => {
                    return (
                      <CEPCardItem
                        key={index}
                        name={assignment.resource_details.name}
                        date={assignment.start_date}
                        path="/cep_assignments/details"
                        onClick={() => {
                          dispatch(
                            setAssignmentDuration(
                              assignment.resource_details.duration
                            )
                          ).then(() => {
                            handleAssignment(
                              assignment.resource_activity.id,
                              assignment.resource_details.id,
                              assignment.status
                            );
                          });
                        }}
                      />
                    );
                  }
                )}
              </div>
              <PerformanceRatings
                header="Your Performance"
                subHeader={`Total Assignments`}
                subHeaderValue={data1}
                data={data}
                last5={last5}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
