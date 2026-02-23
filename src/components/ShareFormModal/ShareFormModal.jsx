import "./shareFormModal.css";
import closeIcon from "../../assets/images/survey/close@3x.png";
import { useState } from "react";
import { ButtonPrimary, ButtonPrimaryOutlined } from "../Buttons/Buttons";
import { useSelector } from "react-redux";

export default function ShareFormModal(props) {
  const [value, setValue] = useState("");
  const [names, setNames] = useState([]);
  const { survey_name, row_id } = useSelector((state) => state.survey);

  let data = [
    {
      name: "testa",
      email: "testa@techknowledge.io",
      user_id: 302,
    },
    {
      name: "ayushi",
      email: "ayushi@gmail.com",
      user_id: 277,
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    data.forEach((obj) => {
      if (
        obj.email.includes(value) &&
        !names.find((data) => data.email.includes(value))
      ) {
        setNames((p) => {
          let tmp = p;
          tmp.push(obj);
          return tmp;
        });
        setValue("");
      }
    });
  };

  return (
    <div className="share-form-modal-container">
      <div className="share-form-modal-wrapper">
        <div className="share-form-modal-header-container">
          <h2 className="header-3 share-form-modal-header">
            Share Survey Form with
          </h2>
          <img
            className="share-form-modal-close-icon"
            src={closeIcon}
            alt="close icon"
            onClick={() => props.closeModal(false)}
          />
        </div>
        <div className="share-form-divider"></div>
        <div className="share-form-input-container">
          <p>People</p>
          <div className="share-form-input-wrapper">
            {names.length !== 0 &&
              names.map((nameObj, index) => {
                return (
                  <div className="share-form-user-container" key={index}>
                    <div
                      key={nameObj.name + Math.random()}
                      className="share-form-user-name"
                    >
                      {nameObj.name}
                    </div>
                    <img
                      className="share-form-user-close-icon"
                      src={closeIcon}
                      alt="close icon"
                    />
                  </div>
                );
              })}
            <form>
              <input
                type="text"
                value={value}
                className="share-form-input open-sans-reg-16"
                placeholder="Add More Poeple..."
                onChange={(e) => setValue(e.target.value)}
              />
              <button hidden onClick={(e) => handleSubmit(e)}></button>
            </form>
          </div>
        </div>
        <div className="share-form-divider share-form-divider-lower"></div>
        <div className="share-form-button-container">
          <div className="share-form-cancel-button-container">
            <ButtonPrimaryOutlined
              title="cancel"
              backgroundColor="blue-blue"
              onClick={() => props.closeModal(false)}
            />
          </div>
          <div className="share-form-share-button-container">
            <ButtonPrimary
              title="Share"
              backgroundColor="blue-blue"
              onClick={() => props.onShare(survey_name, row_id, names)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
