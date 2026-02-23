import React, { useState } from "react";
import { useDispatch } from "react-redux";
import Breadcrumbs from "../../../components/Breadcrumbs";
import { saveFeedbackReqApi } from "../../../services/slices/feedbackSlice";
import "./AskFeedback.scss";
import ChooseSkill from "./ChooseSkill";
import Relation from "./Relation";
import SelectConnection from "./SelectConnection";
import _ from "lodash";

const AskForFeedback = ({ skillTree, load }) => {
  const dispatch = useDispatch();
  const [step, setStep] = useState("1");
  const [recipient, setRecipient] = useState("");
  const [skillName, setSkillName] = useState("");
  const [skillID, setSkillID] = useState("");
  const [relation, setRelation] = useState("");
  const [user_id, setRequestID] = useState("");
  const [user_name, setRequestName] = useState("");
  const [modal, setModal] = useState(false);
  const [recipients, setRecipients] = useState([]);
  const [userIds, setUserIds] = useState([]);
  const [userNames, setUsernames] = useState([]);

  const handleRecipientInsert = (user) => {
    let tmp_rec = JSON.parse(JSON.stringify(recipients));
    let tmp_id = JSON.parse(JSON.stringify(userIds));
    let tmp_names = JSON.parse(JSON.stringify(userNames));
    if (tmp_rec.includes(user.email)) {
      tmp_rec = tmp_rec.filter((tmp) => tmp !== user.email);
      tmp_id = tmp_id.filter((tmp) => tmp !== user.user_id);
      tmp_names = tmp_names.filter((tmp) => tmp !== user.user_name);
    } else {
      tmp_rec.push(user.email);
      tmp_id.push(user.user_id);
      tmp_names.push(user.user_name);
    }
    let res_rec = _.uniq(tmp_rec);
    let res_id = _.uniq(tmp_id);
    let res_names = _.uniq(tmp_names);
    setRecipients(res_rec);
    setUserIds(res_id);
    setUsernames(res_names);
  };

  const saveFeedback = () => {
    skillName.map((item, index) => {
      dispatch(
        saveFeedbackReqApi({
          recipient: recipients,
          request_user_id: userIds,
          request_user_details: userNames,
          relation_with_request_user: relation,
          candidate_requested_skill: item,
          requested_skill_id: skillID[index],
        })
      ).then(
        (res) =>
          res?.data?.status === 200 &&
          index === skillName?.length - 1 &&
          setModal(true)
      );
    });
  };

  return (
    <div>
      <Breadcrumbs
        breadCrumbTitle="Ask for Feedback"
        breadCrumbParent={{ name: "Home", route: "/survey" }}
        breadCrumbParent2={{
          name: "Feedback",
          route: "/survey",
        }}
        breadCrumbParent3={{
          name: "Feedback for you",
          route: "/survey",
        }}
        breadCrumbActive="Ask for Feedback"
      />
      <div className="pt-4 px-4">
        {step === "1" ? (
          <>
            <div className="step-text">STEP 1/3</div>
            <div className="step-header">Choose your skill</div>
            <div className="py-3" style={{ overflowY: "scroll" }}>
              <ChooseSkill
                skillTree={skillTree}
                load={load}
                setStep={setStep}
                setSkillName={setSkillName}
                setSkillID={setSkillID}
                skillName={skillName}
                skillID={skillID}
              />
            </div>
          </>
        ) : step === "2" ? (
          <>
            <div className="step-text">STEP 2/3</div>
            <div className="step-header">Select Connection</div>
            <div className="step-sub-header mt-1">
              Select one Connection on which you want to get feedback.
            </div>
            <div className="py-4">
              <SelectConnection
                template_name={"feedback"}
                setStep={setStep}
                isBack={true}
                setRecipient={setRecipient}
                setRequestID={setRequestID}
                setRequestName={setRequestName}
                setRecipients={(user) => handleRecipientInsert(user)}
                userIds={userIds}
                skillName={skillName}
                skillID={skillID}
              // sendRequest={saveFeedback}
              />
            </div>
          </>
        ) : (
          <>
            <div className="step-text">STEP 3/3</div>
            <div className="step-header">Relation with Feedback giver</div>
            <div className="py-3">
              <Relation
                setStep={setStep}
                setRelation={setRelation}
                relation={relation}
                modal={modal}
                setModal={setModal}
                saveFeedback={saveFeedback}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AskForFeedback;
