import group from "../../assets/images/icons/group.png";
import ButtonTwo from "../../components/Buttons/ButtonTwo/ButtonTwo";
import listIcon from "../../assets/images/survey/group-16@3x.png";
import "./TestCommon.css";

export default function TestCommon(props) {
  return (
    <div
      className={`test-common-user-wrapper test-common-user-wrapper-${props.variant}`}
    >
      <div
        className={`test-common-user-wrapper-left test-common-user-wrapper-left-${props.variant}`}
      >
        <h1 id='common_header' className="header-2 test-common-user-card-header">
          {props.header}
        </h1>
        {props.subtext && <h4 id='common_subtext' className="text-2a test-common-user-card-subtext">
          {props.subtext}
        </h4>}
        {props.variant === "secondary" && (
          <div className="testimg-col">
            <img
              id='common_banner'
              className={`test-common-user-image test-common-user-image-${props.variant}`}
              src={group}
              alt="banner"
            />
          </div>
        )}
        <ul
          id='common_ul'
          className={`test-common-user-list ${props.test ? "test" : ""
            }-common-instructions-list`}
        >
          {props.list.map((item, index) => {
            return (
              <li
                id={`common_li_${index}`}
                className={`text-2a test-common-user-list-item test-list-color-${props.test ? "" : ""
                  }`}
                key={index}
              >
                <img
                  id={`common_img_${index}`}
                  className="test-common-user-list-image"
                  src={listIcon}
                  alt="list item"
                />
                <p id={`common_item_${index}`}>{item}</p>
              </li>
            );
          })}
        </ul>
        {props.subheader && <h6
          id={`common_sub_header`} className="header-4 test-common-user-sub-header">
          {props.subheader}
        </h6>}
        {props.buttonText && (
          <ButtonTwo
            id={`btn_${props.buttonText}`}
            disabled={props.disabled}
            title={props.buttonText}
            backgroundColor="blue-blue"
            onClick={props.onClick}
          />
        )}
      </div>
      {props.variant !== "secondary" && (
        <div className="testimg-col">
          <img id={`common_second_banner`} className="test-common-user-image" src={group} alt="banner" />
        </div>
      )}
    </div>
  );
}
