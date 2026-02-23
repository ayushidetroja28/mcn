import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Loader } from "../../../components";
import { ButtonPrimary } from "../../../components/Buttons/Buttons";
import CEPTip from "../../../components/CEPTip/CEPTip";
import { getBackToCEP, getCEPActions, setCEPPlanId } from "../../../services/slices/cepSlice";
import {
  cleanStates,
  getTest
} from "../../../services/slices/testSlice";
import "./TestGeneration.css";

export default function TestGeneration() {
  const { profile } = useSelector((state) => state.survey);
  const { data } = useSelector((state) => state.personalInfo);
  const { candidateProfileData } = useSelector(
    (state) => state.auth
  );
  const [showLoader, setShowLoader] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.test);

  const handleTakeTest = () => {
    dispatch(getBackToCEP(true));
    dispatch(cleanStates()).then(() => {
      dispatch(getCEPActions()).then((cepRes) => {
        let status = cepRes.data.response;
        if (status.cep === "done") {
          dispatch(setCEPPlanId(status?.cep_plan_id));
          let skill = candidateProfileData?.skill ? JSON.parse(candidateProfileData?.skill) : '';
          if (skill?.length > 0) {
            dispatch(getTest(skill)).then(
              (response) => {
                if (response?.data?.statusCode === 200) {
                  let id = response.data.response[0].id;
                  navigate("/test/test_instructions/" + id);
                } else {
                  toast.error(response?.data?.response);
                }
              }
            );
          } else {
            toast.error("Please add technical skill from profile!")
          }

        }
      })
    });
  };

  const geTipText = () => {
    return (
      <div className="cep-test-generation-tip-container-text">
        <h1 className="text-3">
          If you pass test with good score, you will earn
        </h1>
      </div>
    );
  };

  return (
    <div className="test-generation-container">
      {loading && <Loader />}
      <h1 className="header-1">Hi {profile?.first_name},</h1>
      <div className="test-generation-take-test-card">
        <h1 className="header-2">
          Based on your skills, system has generated a test for you.
        </h1>
        <h1 className="text-medium-normal test-generation-description">
          Based on your test result system will generate Career Enhancement Plan
          for you
        </h1>
        <ButtonPrimary
          disabled={loading}
          title="take test"
          backgroundColor="blue-blue"
          onClick={() => handleTakeTest()}
        />
      </div>
      <div className="cep-test-generation-tip-container">
        <CEPTip tip={geTipText()} onClick={() => { }} />
      </div>
    </div>
  );
}
