import close from "../../assets/images/survey/close@3x.png";
import "./SWOT.css";

export default function SWOTModal() {
  const data = ["Photoshop", "Wireframe"];

  return (
    <div className="swot-modal-container">
      <div className="swot-modal-wrapper">
        <div className="swot-modal-header-container">
          <h1 className="header-3">Strength</h1>
          <img src={close} alt="close" className="swot-modal-close-image" />
        </div>
        <div className="swot-modal-item-list swot-list-item-container">
          {data.map((strength, index) => {
            return (
              <h1 className="text-1bb swot-item-text" key={index}>
                {strength}
              </h1>
            );
          })}
        </div>
      </div>
    </div>
  );
}
