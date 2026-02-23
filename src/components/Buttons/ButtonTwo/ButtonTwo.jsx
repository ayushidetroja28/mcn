import { useEffect } from "react";
import "./ButtonTwo.css";

export default function ButtonTwo({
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
  backImageLarge,
  fullWidth,
  ref,
}) {

  return (
    <div className="generic-button-two-container">
      <button
        id={id ? id : ""}
        ref={ref}
        onClick={onClick}
        className={`generic-button-two ${font} ${outlined ? "outlined" : ""
          } ${backgroundColor} ${disabled ? "disabled" : ""} ${backImage ? "back-image" : ""
          } ${frontImage ? "front-image" : ""} ${rounded ? "rounded" : ""}
        } ${backImageLarge ? "back-image-large" : ""} ${fullWidth ? "full-width" : ""
          }`}
      >
        {backImage && (
          <img
            className="generic-button-two-back-image"
            src={backImage}
            alt="icon"
          />
        )}
        {backImageLarge && (
          <img
            className="generic-button-two-back-image-large"
            src={backImageLarge}
            alt="icon"
          />
        )}
        {title}
        {frontImage && (
          <img
            className="generic-button-two-front-image"
            src={frontImage}
            alt="icon"
          />
        )}
      </button>
    </div>
  );
}
