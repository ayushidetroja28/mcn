import { useState } from "react";
import {
  ButtonPrimary,
  ButtonPrimaryOutlined,
} from "../../../components/Buttons/Buttons";
import dropDown from "../../../assets/images/survey/clip-1346-copy-3@3x.png";
import TrainingsCard from "../../../components/TrainingsCard/TrainingsCard";
import training1 from "../../../assets/images/photoshop.jpg";
import training2 from "../../../assets/images/Photoshop-1.webp";
import training3 from "../../../assets/images/photoshop-3.jpg";
import "./SuggestionTrainings.css";

export default function SuggestionTrainings(props) {
  const [sort, setSort] = useState("Date");
  const [selected, setSelected] = useState("all");

  let trainingData = [
    {
      title: "Ultimate Photoshop Training: From Beginner to Pro",
      image: training1,
      date: "Mon Jul 3 2023 21:23:33",
      pending: false,
    },
    {
      title: "Photoshop CC 2020 MasterClass",
      image: training2,
      date: "Mon Jul 1 2023 21:23:33",
      pending: true,
    },
    {
      title: "Adobe Photoshop CC - Essentials Training Course",
      image: training3,
      date: "Mon Jul 31 2023 21:23:33",
      pending: true,
    },
  ];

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
      let x = a.title.toLowerCase();
      let y = b.title.toLowerCase();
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

  const [data, setData] = useState(trainingData);

  const getDone = () => {
    return trainingData.filter((test) => test.pending === true).length;
  };
  const getPending = () => {
    return trainingData.filter((test) => test.pending === false).length;
  };
  const filterTraining = (filter) => {
    if (filter === "all") {
      setData(trainingData);
      setSelected("all");
    }
    if (filter === "done") {
      let tmp = [...trainingData];
      let tmp_response = tmp.filter((training) => training.pending === true);
      setData([...tmp_response]);
      setSelected("done");
    }
    if (filter === "pending") {
      let tmp = [...trainingData];
      let tmp_response = tmp.filter((training) => training.pending === false);
      setData([...tmp_response]);
      setSelected("pending");
    }
  };

  return (
    <div className="suggestion-trainings-container">
      <div className="suggestion-tests-header-container">
        <h1 className="header-1 suggestion-tests-header-text">
          {props.feedback ? "Feedback on Training by Coach" : "Trainings"}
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
      {!props.feedback && (
        <div className="suggestion-test-filter-buttons-container">
          <div className="requested-survey-filter-button-wrapper-1">
            {selected === "all" ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`All`}
                onClick={() => {
                  filterTraining("all");
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`All`}
                onClick={() => {
                  filterTraining("all");
                }}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-2">
            {selected === "done" ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`Trainings Done (${getDone()})`}
                onClick={() => {
                  filterTraining("done");
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`Trainings Done (${getDone()})`}
                onClick={() => {
                  filterTraining("done");
                }}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-3">
            {selected === "pending" ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`Trainings Pending (${getPending()})`}
                onClick={() => {
                  filterTraining("pending");
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`Trainings Pending (${getPending()})`}
                onClick={() => {
                  filterTraining("pending");
                }}
              />
            )}
          </div>
        </div>
      )}
      <div className="recommended-trainings-trainings-card-container suggestion-trainings-list-container">
        {data.map((data, index) => {
          return (
            <TrainingsCard
              key={index}
              feedback={props.feedback}
              suggestion
              date={data.date}
              duration
              title={data.title}
              image={data.image}
              level={data?.level}
              pending={data.pending}
              buttonText={!data.pending ? "Start training" : "view details"}
              onClick={() => { }}
            />
          );
        })}
      </div>
    </div>
  );
}
