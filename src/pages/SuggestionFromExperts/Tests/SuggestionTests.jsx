import dropDown from "../../../assets/images/survey/clip-1346-copy-3@3x.png";
import { useEffect, useState } from "react";
import "./SuggestionTests.css";
import {
  ButtonPrimary,
  ButtonPrimaryOutlined,
} from "../../../components/Buttons/Buttons";
import SuggestionListItem from "../../../components/SuggestionListItem/SuggestionListItem";
import FeedbackModal from "../../../components/FeedbackModal/FeedbackModal";

export default function SuggestionTests(props) {
  const [sort, setSort] = useState("Date");
  const [selected, setSelected] = useState("all");
  const [detailsModal, setDetailsModal] = useState(false);

  let projectData = [
    {
      name: "Photoshop",
      date: "Mon Jul 31 2023 21:23:20 GMT+0530",
      level: "3",
      complete: false,
      suggested_by: "Product Designer",
    },
    {
      name: "Prototype",
      date: "Mon Jul 20 2023 21:23:20 GMT+0530",
      level: "2",
      complete: true,
      suggested_by: "UX Designer",
    },
  ];

  const [data, setData] = useState(projectData);

  const getDone = () => {
    return projectData.filter((test) => test.complete === true).length;
  };
  const getPending = () => {
    return projectData.filter((test) => test.complete === false).length;
  };
  const filterTests = (filter) => {
    if (filter === "all") {
      setData(projectData);
      setSelected("all");
    }
    if (filter === "done") {
      let tmp = [...projectData];
      let tmp_response = tmp.filter(
        (assignment) => assignment.complete === true
      );
      setData([...tmp_response]);
      setSelected("done");
    }
    if (filter === "pending") {
      let tmp = [...projectData];
      let tmp_response = tmp.filter(
        (assignment) => assignment.complete === false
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
    <div className="suggestion-test-container">
      {detailsModal && <FeedbackModal onClose={() => setDetailsModal(false)} />}
      <div className="suggestion-tests-header-container">
        <h1 className="header-1 suggestion-tests-header-text">
          {props.feedback ? "Feedback on Tests by Coach" : "Test"}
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
                  filterTests("all");
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`All`}
                onClick={() => {
                  filterTests("all");
                }}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-2">
            {selected === "done" ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`Tests Done (${getDone()})`}
                onClick={() => {
                  filterTests("done");
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`Tests Done (${getDone()})`}
                onClick={() => {
                  filterTests("done");
                }}
              />
            )}
          </div>
          <div className="requested-survey-filter-button-wrapper-3">
            {selected === "pending" ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`Tests Pending (${getPending()})`}
                onClick={() => {
                  filterTests("pending");
                }}
              />
            ) : (
              <ButtonPrimaryOutlined
                rounded
                backgroundColor="blue-blue"
                title={`Tests Pending (${getPending()})`}
                onClick={() => {
                  filterTests("pending");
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
              feedback={props.feedback}
              key={index}
              title={data.name}
              date={data.date}
              level={data.level}
              complete={data.complete}
              suggestedBy={data.suggested_by}
              buttonText={data.complete ? "view details" : "take test"}
              onClick={() => setDetailsModal(true)}
            />
          );
        })}
      </div>
    </div>
  );
}
