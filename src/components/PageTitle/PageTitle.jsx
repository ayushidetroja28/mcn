import React from "react";
import "./PageTitle.css";

const PageTitle = ({ id, title }) => {
  return <h1 id={id ? id : ""} className="page-title">{title}</h1>;
};

export default PageTitle;
