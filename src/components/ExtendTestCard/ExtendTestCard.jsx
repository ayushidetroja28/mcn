import { ButtonPrimary } from "../Buttons/Buttons";
import "./ExtendTestCard.css";
import coin from "../../assets/images/icons/coin.png";

export default function ExtendTestCard({ name, description, handleClick, coins }) {
  return (
    <div className={`test-extend-card-container d-flex justify-content-between flex-column`}>
      <div className="px-2">
        <h1 className="header-3 description-css" id='header_name'>{name}</h1>
        <h1 className="date-1 question-list-item-question-type description-css" id='description'>
          {description}
        </h1>

      </div>
      <div>

        {coins && (
          <div className="p-2">
            <div className="coin-container">
              <img src={coin} alt="" className="coin-image" />
              <h1 id='coin' className="header-6 coin-image-text">{coins || 200}</h1>
            </div>
          </div>
        )}
        <ButtonPrimary
          id='btn_take_test'
          fullWidth
          backgroundColor="blue-blue"
          title="Take Test"
          onClick={() => handleClick()}
        />
      </div>
    </div>
  );
}
