import { useState } from "react";
import TakeFeedbackWrapper from "../../../components/TakeFeedbackWrapper/TakeFeedbackWrapper";
import { useEffect } from "react";
import {
  ButtonSecondary,
  ButtonSecondaryOutlined,
} from "../../../components/Buttons/Buttons";
import backArrow from "../../../assets/images/survey/left-arrow-blue.png";
import nextArrow from "../../../assets/images/survey/right-arrow.png";
import "./FeedbackTraining.css";
import SurveyFormConfirmation from "../../../components/SurveyFormConfirmation/SurveyFormConfirmation";
import coin from "../../../assets/images/icons/coin.png";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import FeedbackModal from "./FeedbackModal";
import { submitFeedbackByTrainingIDApi } from "../../../services/slices/trainingSlice";
import TokenCreditModal from "../../../components/TokenCreditModal";
import { toast } from "react-toastify";
import { getTokenTransactionsApi } from "../../../services/slices/tokenSlice";

export default function FeedbackTraining() {
  let data = {
    feedback_form: [
      {
        Q1: "Did the training meet your expectations?",
        options: {
          option1: "Exceeded expectations",
          option2: "Met expectations",
          option3: "Did not meet expectations",
        },
      },
      {
        Q2: "Did the training engage and hold your attention?",
        options: {
          option1: "Extremely engaging",
          option2: "Moderately engaging",
          option3: "Not at all engaging",
        },
      },
      {
        Q3: "How well was the training structured?",
        options: {
          option1: "Impeccably structured",
          option2: "Adequately structured",
          option3: "Disorganized",
        },
      },
      {
        Q4: "Any suggestions for improving the course",
      },
      {
        Q5: "Rate your overall experience of the course",
      },
    ],
  };

  const [counter, setCounter] = useState(0);
  const [form, setForm] = useState(data);
  const [activeQuestion, setActiveQuestion] = useState(
    form.feedback_form[counter]
  );
  const [openModal, setOpenModal] = useState(false);

  const handleChange = (response) => {
    setForm((p) => {
      let tmp = { ...p };
      tmp.feedback_form[counter].textResponse = response;
      return tmp;
    });
  };

  const handleClick = (index) => {
    setForm((p) => {
      let tmp = { ...p };
      tmp.feedback_form[counter].response = [index];
      return tmp;
    });
  };

  useEffect(() => {
    setActiveQuestion(form.feedback_form[counter]);
  }, [counter]);

  // console.log("----------", form.feedback_form?.[0]?.options?.[Object.keys(form.feedback_form?.[0]?.options)[form.feedback_form?.[0]?.response?.[0]]]);
  const increment = () => {
    if (counter === form.feedback_form.length - 1) {

      callAPI();
    } else {
      setCounter((p) => {
        let n = p + 1;
        return n;
      });
    }
  };

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const location = useLocation();
  const params = new URLSearchParams(location.search);

  // Get individual parameters
  const instance = params?.get('instance');
  const id = params?.get('id');
  const [modal, setModal] = useState(true);

  const [tokenModal, setTokenModal] = useState(false);
  const [creditedToken, setCreditedToken] = useState(0);

  const callAPI = () => {
    console.log("----form.feedback_form--------", form.feedback_form);
    let feedback = {
      "meet_your_expectations": form.feedback_form?.[0]?.options?.[Object.keys(form.feedback_form?.[0]?.options)[form.feedback_form?.[0]?.response?.[0]]],
      "engage_and_hold_your_attention": form.feedback_form?.[1]?.options?.[Object.keys(form.feedback_form?.[1]?.options)[form.feedback_form?.[1]?.response?.[0]]],
      "suggestions": form.feedback_form?.[3]?.textResponse,
      "training_structured": form.feedback_form?.[2]?.options?.[Object.keys(form.feedback_form?.[2]?.options)[form.feedback_form?.[2]?.response?.[0]]],
      "optional": form.feedback_form?.[4]?.textResponse,
      "rating": form.feedback_form?.[4]?.response?.[0] + 1,
    };
    console.log("----feedback--------", feedback);

    let payload = {
      "user_type": "candidate",
      "activity": "trainings",
      "feedback_receiver_id": Number(localStorage.getItem("user_id")),
      "feedback_receiver_type": "training",
      "activity_details": {
        "id": Number(instance)
      },
      "feedback": feedback,
    }
    dispatch(submitFeedbackByTrainingIDApi(payload)).then((res) => {
      console.log("-----res-------", res);

      if (res?.data?.statusCode === 200) {
        if (res?.data?.response?.token?.status === 200) {
          dispatch(getTokenTransactionsApi());
          setCreditedToken(res?.data?.response?.token?.tokens_credited)
          setTokenModal(true);
        } else {
          navigate("/completed_trainings")
        }
      } else {
        toast.error(res?.data?.error_message || "Error from api")
      }
    })
  }

  return (
    <div className="feedback-training-container">
      {modal && <FeedbackModal modal={modal} setModal={setModal} />}
      {tokenModal && <TokenCreditModal modal={tokenModal} setModal={setTokenModal} token={creditedToken} message="by giving feedback" path="/completed_trainings" />}
      <div>
        <h1 className="text-tiny-semi-normal feedback-training-steps-text">
          Step {counter + 1}/5
        </h1>
        <h1 className="header-1 feedback-training-header-text">
          Review and Rating
        </h1>
        <TakeFeedbackWrapper
          response={activeQuestion.response}
          activeQuestion={activeQuestion}
          question={counter}
          onClick={handleClick}
          onChange={handleChange}
          textResponse={form.feedback_form[counter].textResponse}
        />
      </div>
      <div className="survey-footer-container">
        <div className="survey-footer-lower-container">
          <div className="survey-footer-button-container feedback-training-footer-container">
            {counter !== 0 && (
              <ButtonSecondaryOutlined
                title="BACK"
                backgroundColor="blue-blue"
                backImageLarge={backArrow}
                onClick={() =>
                  setCounter((p) => {
                    let n = p - 1;
                    return n;
                  })
                }
              />
            )}
            <ButtonSecondary
              title={
                counter === form.feedback_form.length - 1 ? "Submit" : "Next"
              }
              backgroundColor="blue-blue"
              frontImage={nextArrow}
              onClick={() => increment()}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
