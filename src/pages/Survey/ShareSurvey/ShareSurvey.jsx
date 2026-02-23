import { useDispatch, useSelector } from "react-redux";
import SelectConnection from "../../Feedback/AskForFeedback/SelectConnection";
import { shareSurvey } from "../../../services/slices/surveySlice";
import SurveyFormConfirmation from "../../../components/SurveyFormConfirmation/SurveyFormConfirmation";
import "./ShareSurvey.css";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import _ from "lodash";

export default function ShareSurvey() {
  const { row_id, survey_name } = useSelector((state) => state.survey);
  const [openModal, setOpenModal] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [recipient, setRecipient] = useState("");
  const [user_id, setRequestID] = useState("");
  const [sendRequest, setSendRequest] = useState(false);
  const [recipients, setRecipients] = useState([]);
  const [userIds, setUserIds] = useState([]);
  const { id } = useParams();
  const setStep = () => { };

  // const setRecipient = (email) => {
  //   // console.log(email);
  //   handleShareSurvey();
  // };
  // const setRequestID = (name) => {
  //   // console.log(name);
  // };
  const setRequestName = (id) => {
    // console.log(id);
  };

  const handleShareSurvey = () => {
    let tmp = {
      recipient: recipients,
      survey_receiver_id: userIds,
    };
    tmp.survey_name = survey_name;
    tmp.survey_id = id;
    // console.log(tmp)
    dispatch(shareSurvey(tmp));
    setOpenModal(true);
  };

  // useEffect(() => {
  //   if (sendRequest && recipient && user_id) {
  //     handleShareSurvey();
  //   }
  // }, [sendRequest, recipient, user_id]);

  const handleRecipientInsert = (user) => {
    let tmp_rec = JSON.parse(JSON.stringify(recipients));
    let tmp_id = JSON.parse(JSON.stringify(userIds));
    if (tmp_rec.includes(user.email)) {
      tmp_rec = tmp_rec.filter((tmp) => tmp !== user.email);
      tmp_id = tmp_id.filter((tmp) => tmp !== user.user_id);
    } else {
      tmp_rec.push(user.email);
      tmp_id.push(user.user_id);
    }
    let res_rec = _.uniq(tmp_rec);
    let res_id = _.uniq(tmp_id);
    setRecipients(res_rec);
    setUserIds(res_id);
  };

  return (
    <div className="share-survey-container">
      {openModal && (
        <SurveyFormConfirmation
          modal={openModal}
          // setModal={setOpenModal(false)}
          header="Survey form sent successfully"
          onClick={setOpenModal}
          redirect={() => navigate("/survey")}
        />
      )}
      <div className="step-header">Select Connection</div>
      <div className="step-sub-header mt-1">
        Select one Connection on which you want to share survey.
      </div>
      <div className="py-4">
        <SelectConnection
          template_name={"survey"}
          setStep={() => setSendRequest(true)}
          setRecipient={setRecipient}
          setRecipients={(user) => handleRecipientInsert(user)}
          setRequestID={setRequestID}
          setRequestName={setRequestName}
          userIds={userIds}
          survey_id={id}
          sendRequest={handleShareSurvey}
        />
      </div>
    </div>
  );
}
