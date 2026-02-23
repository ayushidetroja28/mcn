import "./ImageInput.css";

export default function ImageInput(props) {
  return (
    <div
      className={`image-input-block-container ${props.disabled ? "disabled" : ""
        } ${props.showCase ? "show-case" : ""}`}
    >
      <div
        id='image_input'
        className={`image-input-block-wrapper`}
        onClick={() => props.onClick(props.index)}
      >
        <img
          id='image_img'
          className="image-input-block-image"
          src={props.image}
          alt="block"
        />
      </div>
      <input
        value={props.response}
        id='input_logo_name'
        className="image-input-block-input"
        type="text"
        placeholder="Logo Name"
        onChange={(e) => props.handleLogoInput(e.target.value, props.index)}
      />
    </div>
  );
}
