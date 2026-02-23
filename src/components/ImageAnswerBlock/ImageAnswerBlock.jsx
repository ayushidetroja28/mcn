import checkIcon from "../../assets/images/survey/check-copy-6@3x.png";
import "./ImageAnswerBlock.css";

export default function ImageAnswerBlock(props) {
  return (
    <div
      className={`image-answer-block-container ${
        props.disabled ? "disabled" : ""
      } ${props.showCase ? "show-case" : ""}`}
    >
      {props.data.map((block, index) => {
        return (
          <div
            className={`image-answer-block-wrapper ${
              props.selected?.includes(index) ? "selected" : ""
            }`}
            onClick={() => props.onClick(index)}
            key={index}
          >
            {props.selected?.includes(index) && (
              <img
                className="image-answer-block-check-image"
                src={checkIcon}
                alt="check"
              />
            )}
            <img
              className="image-answer-block-image"
              src={block.image}
              alt="block"
            />
            <h1 className="text-tiny-bold">{block.text}</h1>
          </div>
        );
      })}
    </div>
  );
}
