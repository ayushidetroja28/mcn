import coin from "../../assets/images/icons/coin.png";
import lock from "../../assets/images/survey/lock.png";
import "./CEPCoinsCollected.css";

export default function CEPCoinsCollected({ tokens }) {
  const getFeature = (text) => {
    return (
      <div className="cep-coins-collected-feature">
        <img className="cep-coins-lock-image" src={lock} alt="" />
        <h1 className="text-2c cep-coins-collected-feature-text">{text}</h1>
        <div className="cep-coins-collected-feature-extra-text-container">
          <h1 className="text-1aa cep-coins-collected-feature-extra-text">
            Free
          </h1>
        </div>
      </div>
    );
  };

  return (
    <div className="cep-coins-colected-container">
      <div className="cep-coins-collected-header-container">
        <h1 className="nav-link-text-2 cep-coins-collected-header-text">
          TOKENS
        </h1>
        <div className="cep-coins-collected-coins-container">
          <img className="cep-coins-collected-image" src={coin} alt="coin" />
          <h1 className="text-normal-sans cep-coins-collected-count">
            {tokens?.tokens_remaining}
          </h1>
        </div>
      </div>
      <div className="cep-coins-collected-lower-container">
        <h1 className="text-tiny-normal-11 cep-coins-text">Collect</h1>
        <h1 className="text-bold-11 cep-coins-text">250</h1>
        <h1 className="text-tiny-normal-11 cep-coins-text">
          more tokens and unlock features
        </h1>
      </div>
      <div className="cep-coins-collected-features-container">
        {getFeature("1 Test")}
        {getFeature("1 Interview")}
        {getFeature("1 Training")}
      </div>
    </div>
  );
}
