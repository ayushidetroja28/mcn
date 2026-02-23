import React, { useState } from "react";
import { useDispatch } from "react-redux";
import Breadcrumbs from "../../../components/Breadcrumbs";
import { saveRecommendationReqApi } from "../../../services/slices/recommendationSlice";
import "./AskRecommendations.scss";
import Relation from "./Relation";
import SelectConnection from "../../Feedback/AskForFeedback/SelectConnection";
import _ from "lodash"

const AskForRecommendations = () => {
  const dispatch = useDispatch();
  const [step, setStep] = useState("1");
  const [recipient, setRecipient] = useState("");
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


  const saveRecommendation = () => {
    dispatch(
      saveRecommendationReqApi({
        recipient: recipients,
        request_user_id: userIds,
        request_user_details: userNames,
        relation_with_request_user: relation,
      })
    ).then((res) => res?.data?.status === 200 && setModal(true));
  };

  return (
    <div>
      <Breadcrumbs
        breadCrumbTitle="Ask for Recommendations"
        breadCrumbParent={{ name: "Home", route: "/survey" }}
        breadCrumbParent2={{
          name: "Recommendations",
          route: "/survey",
        }}
        breadCrumbParent3={{
          name: "Recommendations for you",
          route: "/survey",
        }}
        breadCrumbActive="Ask for Recommendations"
      />
      <div className="pt-4 px-4">
        {step === "1" ? (
          <>
            <div className="step-text">STEP 1/2</div>
            <div className="step-header">Select Connection</div>
            <div className="step-sub-header mt-1">
              Select one Connection on which you want to get recommendations.
            </div>
            <div className="py-4">
              <SelectConnection
                template_name={"recommendation"}
                setStep={setStep}
                setRecipient={setRecipient}
                setRequestID={setRequestID}
                setRequestName={setRequestName}
                setRecipients={(user) => handleRecipientInsert(user)}
                userIds={userIds}
              />
            </div>
          </>
        ) : (
          <>
            <div className="step-text">STEP 2/2</div>
            <div className="step-header">
              Relation with Recommendations giver
            </div>
            <div className="py-3">
              <Relation
                setRelation={setRelation}
                relation={relation}
                modal={modal}
                setModal={setModal}
                saveRecommendation={saveRecommendation}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AskForRecommendations;
