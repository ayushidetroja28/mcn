import dropDown from "../../../assets/images/survey/clip-1346-copy-3@3x.png";
import { useState } from "react";
import "../Tests/SuggestionTests.css";
import {
  ButtonPrimary,
  ButtonPrimaryOutlined,
} from "../../../components/Buttons/Buttons";
import SuggestionListItem from "../../../components/SuggestionListItem/SuggestionListItem";

export default function SuggestionMentoring(props) {
  const [sort, setSort] = useState("Date");
  const [selected, setSelected] = useState("all");

  let mentoringData = [
    {
      name: "Photoshop",
      date: "Mon Jul 3 2023 21:23:20 GMT+0530",
      level: "3",
      complete: false,
      suggested_by: "Product Designer",
    },
    {
      name: "Prototype",
      date: "Mon Jul 1 2023 21:23:20 GMT+0530",
      level: "2",
      complete: true,
      suggested_by: "UX Designer",
    },
    {
      name: "Wireframe",
      date: "Mon Jul 31 2023 21:23:20 GMT+0530",
      level: "2",
      complete: true,
      suggested_by: "UX Designer",
    },
  ];

  const [data, setData] = useState(mentoringData);

  const getDone = () => {
    return mentoringData.filter((test) => test.complete === true).length;
  };
  const getPending = () => {
    return mentoringData.filter((test) => test.complete === false).length;
  };
  const filterCoaching = (filter) => {
    if (filter === "all") {
      setData(mentoringData);
      setSelected("all");
    }
    if (filter === "done") {
      let tmp = [...mentoringData];
      let tmp_response = tmp.filter((mentoring) => mentoring.complete === true);
      setData([...tmp_response]);
      setSelected("done");
    }
    if (filter === "pending") {
      let tmp = [...mentoringData];
      let tmp_response = tmp.filter(
        (mentoring) => mentoring.complete === false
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
    <div className="suggestion-mentoring-container">
      <div className="suggestion-tests-header-container">
        <h1 className="header-1 suggestion-tests-header-text">
          {props.feedback
            ? "Feedback on Mentoring Sessions by Mentor"
            : "Mentoring Sessions"}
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
                  filterCoaching("all");
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`All`}
                onClick={() => {
                  filterCoaching("all");
                }}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-2">
            {selected === "done" ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`Mentoring Sessions Done (${getDone()})`}
                onClick={() => {
                  filterCoaching("done");
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`Mentoring Sessions Done (${getDone()})`}
                onClick={() => {
                  filterCoaching("done");
                }}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-3">
            {selected === "pending" ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`Mentoring Sessions Pending (${getPending()})`}
                onClick={() => {
                  filterCoaching("pending");
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`Mentoring Sessions Pending (${getPending()})`}
                onClick={() => {
                  filterCoaching("pending");
                }}
              />
            )}
          </div>
        </div>
      )}
      <div className="suggestion-test-list-container">
        {data.map((data, index) => {
          return (
            <SuggestionListItem
              key={index}
              feedback={props.feedback}
              title={data.name}
              date={data.date}
              level={data.level}
              complete={data.complete}
              suggestedBy={data.suggested_by}
              buttonText={data.complete ? "view details" : "schedule session"}
            />
          );
        })}
      </div>
    </div>
  );
}
