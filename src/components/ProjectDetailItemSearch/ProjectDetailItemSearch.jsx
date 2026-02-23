import * as Icon from "react-feather";
import coin from "../../assets/images/icons/coin.png";
import bad from "../../assets/images/survey/bad-fotor-bg-remover-2023061511440.png";
import good from "../../assets/images/survey/good-fotor-bg-remover-2023061511658.png";
import great from "../../assets/images/survey/great-fotor-bg-remover-2023061511710.png";
import okay from "../../assets/images/survey/okay-fotor-bg-remover-2023061511722.png";
import terrible from "../../assets/images/survey/terrible-fotor-bg-remover-2023061511734.png";
import ButtonComponent from "../Button";
import "./ProjectDetailItemSearch.css";
import ReactReadMoreReadLess from "react-read-more-read-less";

export default function ProjectDetailItemSearch(props) {
  const getEmoji = (rating) => {
    if (rating < 0.5) return terrible;
    if (rating > 0.5 && rating <= 1.5) return bad;
    if (rating > 1.5 && rating <= 2.5) return okay;
    if (rating > 2.5 && rating <= 3.5) return good;
    if (rating > 3.5 && rating <= 5) return great;
  };

  return (
    <div className="project-detail-item-container">
      <div className="project-detail-item-top-container">
        <div className="w-100 project-detail-header-container">
          <div className="w-100 d-flex justify-content-between">
            <div className={`${props.feedback ? "project-detail-header-text-container" : ""}`}>
              <h1 className="header-3 project-detail-header-text" id={`title`}>
                {props.title}
              </h1>
            </div>
            {!props.assignment && <div className="d-flex gap-2">
              {props.type && <Icon.User className="ficon my-auto" size={16} color="#9E9E9E" />}
              <h1 className="text-3 project-detail-header-type my-auto" id={`type`}>{props.type}</h1>
            </div>}
          </div>


        </div>

      </div>

      <div className="d-flex">
        {/* {(props.date && <div id={`date`} className="project-detail-date-container">
          <img src={dateImage} alt="date" className="project-detail-date-image" />
          <h1 id={`h1_date`} className="text-2 project-detail-date-text">{`${props.date ? getDate(
            props.date
          ) : "-"}`}</h1>
        </div>)} */}
        <h1 id={`h1_description`} className="text-3 project-detail-date-text">
          <ReactReadMoreReadLess
            charLimit={200}
            readMoreClassName="text-primary"
            readLessClassName="text-primary"
            readMoreText={"Read more"}
            readLessText={"Read less"}
          >
            {`${props.description ? props.description : "-"}`}
          </ReactReadMoreReadLess>
        </h1>

      </div>
      {/* coin and button */}
      <div className="project-detail-coin-button-container">
        <div className="mt-2 d-flex gap-1 flex-wrap">
          {props?.skills?.length > 0 && props?.skills?.map((e, i) => i < 5 && <span className="me-1 skill-tag">{e?.name || e?.skill}</span>)}
          {props?.level && <span className="me-1 level-tag">{props?.level}</span>}
          {<span className="me-1 token-tag"><img src={coin} alt="" className="coin-image" />{props.coins}</span>}
        </div>
        {/* <div className="coin-duration-container">
          <div className="coin-container">
            <img src={coin} alt="" className="coin-image" />
            <h1 className="header-6 coin-image-text" id={`coin`}>{props.coins}</h1>
          </div>
        </div> */}
      </div>
      <div className="d-flex justify-content-end">

        <ButtonComponent
          type="button"
          name="VIEW"
          size="sm"
          variant="outline-primary"
          onClick={props.onClick}
          id={`view_btn`}
        />
      </div>
    </div>
  );
}
