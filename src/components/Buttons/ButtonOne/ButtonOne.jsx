import "./ButtonOne.css";
import "../../../common/colors.css";

export default function ButtonOne({
  id,
  title,
  onClick,
  font,
  outlined,
  backgroundColor,
  disabled,
  rounded,
  backImage,
  frontImage,
  fullWidth,
  backImageLarge,
}) {
  return (
    <div className="generic-button-one-container">
      <button
        id={id ? id : ""}
        onClick={onClick}
        className={`generic-button-one ${font} ${outlined ? "outlined" : ""
          } ${backgroundColor} ${disabled ? "disabled" : ""} ${backImage ? "back-image" : ""
          } ${frontImage ? "front-image" : ""} ${rounded ? "rounded" : ""} ${fullWidth ? "full-width" : ""
          } ${backImageLarge ? "back-image-large" : ""}`}
      >
        {backImage && (
          <img
            className="generic-button-one-back-image"
            src={backImage}
            alt="icon"
          />
        )}
        {backImageLarge && (
          <img
            className="generic-button-one-back-image-large"
            src={backImageLarge}
            alt="icon"
          />
        )}
        {title}
        {frontImage && (
          <img
            className="generic-button-one-front-image"
            src={frontImage}
            alt="icon"
          />
        )}
      </button>
    </div>
  );
}
