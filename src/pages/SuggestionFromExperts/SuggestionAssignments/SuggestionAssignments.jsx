import { useState } from "react";
import {
  ButtonPrimary,
  ButtonPrimaryOutlined,
} from "../../../components/Buttons/Buttons";
import ProjectCard from "../../../components/ProjectCard/ProjectCard";
import "../../Projects/RecommendedProjects/RecommendedProjects.css";
import { useNavigate } from "react-router";
import dropDown from "../../../assets/images/survey/clip-1346-copy-3@3x.png";

export default function SuggestionAssignments(props) {
  const navigate = useNavigate();
  const [sort, setSort] = useState("Date");
  const [selected, setSelected] = useState("all");
  const data1 = [
    {
      name: "Project6",
      type: "Individual Project",
      level: "Intermediate",
      date: "11 Mar 2020",
      skills: "Prototype, low fidelity, High …",
      coins: "200",
      completed: true,
    },
    {
      name: "Project5",
      type: "Group Project - Connection Assigned",
      level: "Difficult",
      date: "25 May 2020",
      skills: "Prototype, low fidelity, High …",
      coins: "200",
      completed: true,
    },
    {
      name: "Project5",
      type: "Group Project",
      level: "Difficult",
      date: "25 May 2020",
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
      date: "Mon Jul 31 2023 21:23:20 GMT+0530",
      skills: "Prototype, low fidelity, High …",
      coins: "200",
      completed: true,
    },
    {
      name: "Assignment2",
      time_left: "Time Left : 04:00 hrs",
      level: "Intermediate",
      date: "Mon Jul 3 2023 21:23:20 GMT+0530",
      skills: "Prototype, low fidelity, High …",
      coins: "200",
      completed: false,
    },
  ];
  const [data, setData] = useState(data2);

  const getDone = () => {
    return data2.filter((assignment) => assignment.completed === true).length;
  };
  const getPending = () => {
    return data2.filter((assignment) => assignment.completed === false).length;
  };
  const filterAssignments = (filter) => {
    if (filter === "all") {
      setData(data2);
      setSelected("all");
    }
    if (filter === "done") {
      let tmp = [...data2];
      let tmp_response = tmp.filter(
        (assignment) => assignment.completed === true
      );
      setData([...tmp_response]);
      setSelected("done");
    }
    if (filter === "pending") {
      let tmp = [...data2];
      let tmp_response = tmp.filter(
        (assignment) => assignment.completed === false
      );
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
        <h1 className={`header-1`}>Assignments</h1>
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
                title={`all (${data2.length})`}
                onClick={() => filterAssignments("all")}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`all (${data2.length})`}
                onClick={() => filterAssignments("all")}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-2">
            {selected === "done" ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`Assignments Done (${getDone()})`}
                onClick={() => filterAssignments("done")}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`Assignments Done (${getDone()})`}
                onClick={() => filterAssignments("done")}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-3">
            {selected === "pending" ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`Assignments Pending (${getPending()})`}
                onClick={() => filterAssignments("pending")}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`Assignments Pending (${getPending()})`}
                onClick={() => filterAssignments("pending")}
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
