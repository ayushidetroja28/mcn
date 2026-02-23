import { useEffect, useState } from "react";
import sortImage from "../../../assets/images/survey/bars-filter.png";
import dropDown from "../../../assets/images/survey/clip-1346-copy-3@3x.png";
import { useSelector } from "react-redux";
import _ from "lodash";

export default function RecommendedJobsSort({ data, setData }) {
  const { loading, recommededJobs } = useSelector((state) => state.job);
  const [sort, setSort] = useState("Date");
  const [order, setOrder] = useState("asc");

  useEffect(() => {
    if (sort === "Title" && order === "desc") {
      let sorted_array = _.orderBy(data, ["job_title"], ["desc"]);
      setData(sorted_array);
    }
    if (sort === "Title" && order === "asc") {
      let sorted_array = _.orderBy(data, ["job_title"], ["asc"]);
      setData(sorted_array);
    }
    if (sort === "Date" && order === "desc") {
      let sorted_array = _.orderBy(data, ["create_date"], ["desc"]);
      setData(sorted_array);
    }
    if (sort === "Date" && order === "asc") {
      let sorted_array = _.orderBy(data, ["create_date"], ["asc"]);
      setData(sorted_array);
    }
  }, [sort, order]);

  return (
    <div className="recommened-jobs-sort-container">
      <div className="recommended-jobs-sort-wrapper">
        <h1 className="title-2 recommended-jobs-sort-wrapper-text">
          {data.length} Results found
        </h1>
        <div className="recommended-jobs-sort-selector-container">
          <img
            src={sortImage}
            alt=""
            className="recommeded-jobs-sort-selector-image"
            onClick={() => {
              if (order === "asc") setOrder("desc");
              if (order === "desc") setOrder("asc");
            }}
          />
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
                <p className="mont-reg-09" onClick={() => setSort("Date")}>
                  Date
                </p>
              </div>
              <div className="home-drop-down-option">
                <p className="mont-reg-09" onClick={() => setSort("Title")}>
                  Title
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
