import CEPCardItem from "../../../components/CEPCardItem/CEPCardItem";
import PerformanceRatings from "../../../components/PerformanceRatings/PerformanceRatings";
import leftArrow from "../../../assets/images/survey/left-arrow-blue.png";
import { useSelector } from "react-redux";
import {
  getProjectAssignmentOverviewCEP,
  getProjectDetails,
  getProjectInstance,
  getProjectOverview,
  getProjectOverviewCEP,
  setProjectInstanceId,
} from "../../../services/slices/projectSlice";
import { useEffect, useState } from "react";
import { Loader } from "../../../components";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getCEPOverview } from "../../../services/slices/cepSlice";
import { toast } from "react-toastify";

export default function CEPProjects() {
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
      dispatch(getProjectAssignmentOverviewCEP({ url: '/project-overview', cep_plan_id: cepActionRes?.cep_plan_id }))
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

  const handleProject = (id, projectId, status) => {
    setLoading(true);
    if (status === "pending") {
      dispatch(getProjectDetails(projectId)).then((res) => {
        dispatch(setProjectInstanceId(id)).then((res) => {
          if (projectId && id) {
            navigate(`/my_projects/view_project/${projectId}/${id}`);
          } else {
            toast.error("Project id or instance id missing!")
          }
        })
      });
    } else if (status === 'Ongoing') {
      dispatch(getProjectInstance(id)).then((res) => {
        if (projectId && id) {
          navigate(`/my_projects/view_project/submit/${projectId}/${id}`);
        } else {
          toast.error("Project id or instance id missing!")
        }
      });
    } else if (status === 'Done') {
      if (id) {
        navigate(`/my_projects/past_submitted_project/${id}`);
      } else {
        toast.error("Project id or instance id missing!")
      }
    }
    // dispatch(getProjectInstance(129)).then((res) => {
    //   navigate("/cep_projects/details");
    // });
  };

  return (
    <div className="cep-projects-container">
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
            <span className="results-colored-text">Projects</span>
          </div>
        </div>
        <div className="cep-interview-wrapper">
          <h1 className="header-1 training-list-sub-header">Projects</h1>
          {cep_overview && (
            <div className="cep-interview-inner-wrapper">
              <div className="cep-card-item-interview-container">
                {cep_overview.cep_plan[0].cep_resources.projects.resources.map(
                  (project, index) => {
                    return (
                      <CEPCardItem
                        key={index}
                        name={project.resource_details.name}
                        date={project.start_date}
                        path="/cep_projects/details"
                        onClick={() =>
                          handleProject(
                            project.resource_activity.id,
                            project.resource_details.id,
                            project.status
                          )
                        }
                      />
                    );
                  }
                )}
              </div>

              <PerformanceRatings
                header="Your Performance"
                subHeader={`Total Projects`}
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
