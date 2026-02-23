import GreenCheck from "../../assets/images/survey/shape@3x.png";

const Preference = (props) => {
  return (
    <div
      className={`preference-container ${props.selected ? "preference-selected" : ""
        }`}
      onClick={() => props.onClick(props.name)}
    >
      <img id={`img_${props.title}`} className="preference-image" src={props.image} alt="" />
      {props.selected && (
        <img className="preference-check" id={`img_${props.title}`} src={GreenCheck} alt="" />
      )}
      <h6 id={`h6_${props.title}`} className="preference-title title-5">{props.title}</h6>
    </div>
  );
};

export default Preference;
