import { Link } from "react-router-dom";
import SingleChoice from "../../SurveyTemplates/SingleChoice.react";
import EmojiRating from "../../SurveyTemplates/EmojiRating.react";
import StarRating from "../../SurveyTemplates/StarRating.react";
import YesNo from "../../SurveyTemplates/YesNo.react";
import NumberRating from "../../SurveyTemplates/NumberRating.react";
import MultipleChoice from "../../SurveyTemplates/MultipleChoice.react";
import LongAnswer from "../../SurveyTemplates/LongAnswer";
import ShortAnswer from "../../SurveyTemplates/ShortAnswer";
import terribleImage from "../../../assets/images/survey/terrible-fotor-bg-remover-2023061511734.png";
import badImage from "../../../assets/images/survey/bad-fotor-bg-remover-2023061511440.png";
import okayImage from "../../../assets/images/survey/okay-fotor-bg-remover-2023061511722.png";
import goodImage from "../../../assets/images/survey/good-fotor-bg-remover-2023061511658.png";
import greatImage from "../../../assets/images/survey/great-fotor-bg-remover-2023061511710.png";
import startImage from "../../../assets/images/survey/star-image.png";
import thumbsUpImage from "../../../assets/images/survey/thumbsup.png";
import thumbsDownImage from "../../../assets/images/survey/thumbsdown.png";

export const monthArr = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "June",
  "July",
  "Aug",
  "Sept",
  "Oct",
  "Nov",
  "Dec",
];

export const templates = [
  { text: "Single Choice", value: "single_choice" },
  { text: "Multiple Choice", value: "MCQ" },
  { text: "Short Answer", value: "short_answer" },
  { text: "Long Answer", value: "long_answer" },
  { text: "Star Rating", value: "star_rating" },
  { text: "Emoji Rating", value: "emoji_rating" },
  { text: "Yes/No", value: "yes_no" },
  { text: "Number Rating", value: "number_rating" },
];

export const templateSchema = [
  <SingleChoice />,
  <MultipleChoice />,
  <ShortAnswer />,
  <LongAnswer />,
  <StarRating />,
  <EmojiRating />,
  <YesNo />,
  <NumberRating />,
];

export const emojiRatingProps = [
  {
    image: terribleImage,
    text: "Terrible",
  },
  {
    image: badImage,
    text: "Bad",
  },
  {
    image: okayImage,
    text: "Okay",
  },
  {
    image: goodImage,
    text: "Good",
  },
  {
    image: greatImage,
    text: "Great",
  },
];

export const starRatingProps = [
  {
    image: startImage,
    text: "One",
  },
  {
    image: startImage,
    text: "Two",
  },
  {
    image: startImage,
    text: "three",
  },
  {
    image: startImage,
    text: "four",
  },
  {
    image: startImage,
    text: "five",
  },
];

export const yesNoProps = [
  {
    image: thumbsUpImage,
    text: "Yes",
  },
  {
    image: thumbsDownImage,
    text: "No",
  },
];

export const getTemplate = (index) => {
  return templateSchema[index];
};

export const getDate = (data) => {
  let date = new Date(data).getDate();
  let month = monthArr[new Date(data).getMonth()];
  let year = new Date(data).getFullYear();
  return `${date} ${month} ${year}`;
};

export const getTime = (data) => {
  let hours = new Date(data).getHours();
  let minutes = new Date(data).getMinutes();
  if (minutes < 10) {
    minutes = "0" + minutes;
  }
  let suffix = "";
  if (hours > 12) {
    suffix = "PM";
    hours -= 12;
  } else if (hours === 12) {
    suffix = "PM";
  } else {
    suffix = "AM";
  }
  return `${hours}:${minutes} ${suffix}`;
};

export const createPath = (path, name, type) => {
  let currentLink = "";
  let tmp = [];
  if (
    path.pathname.includes("survey") ||
    path.pathname.includes("training_overview") ||
    path.pathname.includes("trainings_in_progress") ||
    path.pathname.includes("recommended_projects") ||
    path.pathname.includes("recommended_assignments") ||
    path.pathname.includes("my_assignments") ||
    path.pathname.includes("my_projects")
  ) {
    tmp.push(
      <Link
        className="breadcrumbs-item breadcrumb-open-sans"
        to={path.pathname.includes("training") ? "/training_overview/trainings" : "/"}
        key="home"
      >
        Home
      </Link>
    );
  }
  if (path.pathname.includes("recommended_trainings")) {
    tmp.push(
      <Link
        className="breadcrumbs-item breadcrumb-open-sans"
        to={"/training_overview"}
        key="trainings"
      >
        Trainings
      </Link>
    );
  }
  const crumbs = path.pathname
    .split("/")
    .filter((crumb) => crumb !== "")
    .map((crumb) => {
      if (!isNaN(+crumb)) {
        return
      }
      let fakeCrumb = "";
      if (crumb === "survey") fakeCrumb = "My Surveys";
      if (crumb === "choose") fakeCrumb = "Choose Preference";
      if (crumb === "templates") fakeCrumb = "Create Surveys";
      if (crumb === "create_surveys") fakeCrumb = "Create Surveys";
      if (crumb === "edit_survey") fakeCrumb = "Edit Survey";
      if (crumb === "share_survey") fakeCrumb = "Share Survey";
      if (crumb === "training_overview") fakeCrumb = "Training";
      if (crumb === "trainings_in_progress") fakeCrumb = "Training";
      if (crumb === "choose_training") fakeCrumb = "Search Trainings";
      if (crumb === "skill_tree") fakeCrumb = "Search Trainings";
      if (crumb === "training_list") fakeCrumb = "Search Trainings";
      if (crumb === "invite") fakeCrumb = "Invite";
      if (crumb === "recommended_projects") fakeCrumb = type;
      if (crumb === "recommended_trainings")
        fakeCrumb = "Recommended Trainings";
      if (crumb === "recommended_assignments")
        fakeCrumb = "Recommended Assignments";
      if (crumb === "project") fakeCrumb = "Project";
      if (crumb === "submit") fakeCrumb = "Submit";
      if (crumb === "create_questions") fakeCrumb = name;
      if (crumb === "view_project") fakeCrumb = name;
      if (crumb === "view_assignment") fakeCrumb = name;
      if (crumb === "submitted_project") fakeCrumb = name;
      if (crumb === "submitted_assignment") fakeCrumb = name;
      if (crumb === "past_submitted_project") fakeCrumb = name;
      if (crumb === "past_submitted_assignment") fakeCrumb = name;
      if (crumb === "my_projects") fakeCrumb = type;
      if (crumb === "my_assignments") fakeCrumb = type;
      if (crumb === "code-online") fakeCrumb = "Code Online";
      if (crumb === "draw-io") fakeCrumb = "Diagram";
      if (crumb === "document") fakeCrumb = "Document";
      if (crumb === "training" || crumb === "start") fakeCrumb = name;
      if (crumb === "training" || crumb === "resume") fakeCrumb = name;
      currentLink += `/${crumb}`;

      return (
        <Link
          className="breadcrumbs-item breadcrumb-open-sans"
          key={crumb}
          to={currentLink}
        >
          <small> / </small>
          {fakeCrumb}
        </Link>
      );
    });
  let breadcrumbs = [...tmp, crumbs];
  return (
    <div>
      {breadcrumbs.map((pathLink) => {
        return pathLink;
      })}
    </div>
  );
};

export const createOptions = (options) => {
  let options_tmp = {};
  for (let option of options) {
    options_tmp[option.name] = option.value;
  }
  return options_tmp;
};
