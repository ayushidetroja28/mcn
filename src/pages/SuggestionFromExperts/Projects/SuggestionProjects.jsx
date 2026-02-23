import { useState } from "react";
import {
  ButtonPrimary,
  ButtonPrimaryOutlined,
} from "../../../components/Buttons/Buttons";
import ProjectCard from "../../../components/ProjectCard/ProjectCard";
import "../../Projects/RecommendedProjects/RecommendedProjects.css";
import { useNavigate } from "react-router";
import dropDown from "../../../assets/images/survey/clip-1346-copy-3@3x.png";
import "./SuggestionProjects.css";

export default function SuggestionProjects(props) {
  const navigate = useNavigate();
  const [sort, setSort] = useState("Date");
  const [selected, setSelected] = useState("all");
  const data1 = [
    {
      name: "Project6",
      type: "Individual Project",
      level: "Intermediate",
      date: "Mon Jul 3 2023 21:23:20 GMT+0530",
      skills: "Prototype, low fidelity, High …",
      coins: "200",
      completed: true,
    },
    {
      name: "Project5",
      type: "Group Project - Connection Assigned",
      level: "Difficult",
      date: "Mon Jul 1 2023 21:23:20 GMT+0530",
      skills: "Prototype, low fidelity, High …",
      coins: "200",
      completed: true,
    },
    {
      name: "Project5",
      type: "Group Project",
      level: "Difficult",
      date: "Mon Jul 31 2023 21:23:20 GMT+0530",
      skills: "Prototype, low fidelity, High …",
      coins: "200",
      completed: false,
    },
  ];

  const data2 = [
    {
      name: "Assignment",
      time_left: "Time Left : 04:00 hrs",
      level: "Intermediate",
      date: "11 Mar 2020",
      skills: "Prototype, low fidelity, High …",
      coins: "200",
    },
  ];
  const [data, setData] = useState(props.assignment ? data2 : data1);

  const getDone = () => {
    return data1.filter((project) => project.completed === true).length;
  };
  const getPending = () => {
    return data1.filter((project) => project.completed === false).length;
  };
  const filterProjects = (filter) => {
    if (filter === "all") {
      setData(data1);
      setSelected("all");
    }
    if (filter === "done") {
      let tmp = [...data1];
      let tmp_response = tmp.filter((project) => project.completed === true);
      setData([...tmp_response]);
      setSelected("done");
    }
    if (filter === "pending") {
      let tmp = [...data1];
      let tmp_response = tmp.filter((project) => project.completed === false);
      setData([...tmp_response]);
      setSelected("pending");
    }
  };

  const sortByDate = (data) => {
    let array = [...data];
    array.sort(function (a, b) {
      var c = new Date(a.date);
      var d = new Date(b.date);
      return c - d;
    });
    setData(array);
    setSort("Date");
  };

  const sortByTitle = (data) => {
    let array = data.concat([]);
    array.sort(function (a, b) {
      let x = a.name.toLowerCase();
      let y = b.name.toLowerCase();
      if (x < y) {
        return -1;
      }
      if (x > y) {
        return 1;
      }
      return 0;
    });
    setData(array);
    setSort("Title");
  };

  return (
    <div className="suggestion-projects-container">
      <div className="suggestion-tests-header-container">
        <h1 className={`header-1`}>
          {props.feedback ? "Feedback on Projects by Coach" : "Projects"}
        </h1>
        <div className="home-controls-container">
          <div className="home-sort-view-container">
            <div className="home-drop-down-wrapper">
              <div className="home-drop-down-container">
                <small className="text-tiny-normal home-drop-down-sort-by">
                  Sort By:{" "}
                  <p className="home-drop-down-entity text-tiny-bold">{sort}</p>
                </small>
                <img
                  src={dropDown}
                  className="home-drop-down-sort-by-image"
                  alt="dummy"
                />
              </div>
              <div className="home-drop-down-options">
                <div className="home-drop-down-option">
                  <p className="mont-reg-09" onClick={() => sortByDate(data)}>
                    Date
                  </p>
                </div>
                <div className="home-drop-down-option">
                  <p className="mont-reg-09" onClick={() => sortByTitle(data)}>
                    Title
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {!props.assignment && !props.feedback && (
        <div className="requested-survey-filter-button-container">
          <div className="requested-survey-filter-button-wrapper-1">
            {selected === "all" ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`all (${data1.length})`}
                onClick={() => filterProjects("all")}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`all (${data1.length})`}
                onClick={() => filterProjects("all")}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-2">
            {selected === "done" ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`Project Done (${getDone()})`}
                onClick={() => filterProjects("done")}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`Project Done (${getDone()})`}
                onClick={() => filterProjects("done")}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-3">
            {selected === "pending" ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`Project Pending (${getPending()})`}
                onClick={() => filterProjects("pending")}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`Project Pending (${getPending()})`}
                onClick={() => filterProjects("pending")}
              />
            )}
          </div>
        </div>
      )}
      <div className="recommended-projects-card-list-container suggestion-projects-card-list-container">
        {data.map((item, index) => {
          return (
            <ProjectCard
              suggestion
              feedback={props.feedback}
              key={index}
              name={item.name}
              buttonText={item.completed ? "view details" : "view project"}
              type={props.assignment ? item.time_left : item.type}
              level={item.level}
              date={item.date}
              skills={item.skills}
              coins={item.coins}
              completed={item.completed}
              onClick={() => {
                if (props.assignment) {
                  navigate("/recommended_assignments/view_assignment");
                } else {
                  navigate("/recommended_projects/view_project");
                }
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
