import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Loader } from "../../../components";
import TestCommon from "../../../components/TestCommon/TestCommon";
import { setCEPPlanId } from "../../../services/slices/cepSlice";
import { cleanStates, getRandomQuestions, getTestInstance, setQuestionSet, setTestSessionID } from "../../../services/slices/testSlice";
import "./TestInstructions.css";

const TestInstructions = () => {
  const { questions_set, loading, test_session_id } = useSelector((state) => state.test);
  const { candidateProfileData } = useSelector((state) => state.auth);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id, instanceId } = useParams();

  const scheduleTest = () => {
    // document.body.requestFullscreen();
    if (id && instanceId) {
      navigate(`/start_skill_test/${id}/${instanceId}`);
    } else if (id) {
      navigate(`/start_skill_test/${id}`);
    } else {
      navigate("/start_skill_test");
    }
  };

  useEffect(() => {
    if (instanceId) {
      dispatch(getTestInstance(instanceId)).then((response) => {
        dispatch(cleanStates()).then((res) => {
          dispatch(setTestSessionID(instanceId));
          dispatch(setCEPPlanId(response?.data?.response?.[0]?.cep_plan_id));
        });
      });
    }
  }, [instanceId])

  useEffect(() => {
    if (id) {
      dispatch(getRandomQuestions({ id: id })).then((res) => {
        if (res?.data?.statusCode === 200) {
          let questionSet = res?.data?.response?.question_set;
          if (questionSet?.length > 0) {
            let tmp = [];
            for (let i = 0; i <= 1; i++) {
              if (questionSet[i]?.id) {
                tmp.push(questionSet[i]?.id);
              }
            }
            // for (let i = 0; i <= 2; i++) {
            //   if (questionSet[i]?.id) {
            //     tmp.push(questionSet[i]?.id);
            //   }
            // }
            dispatch(setQuestionSet({
              id: tmp,
              questionSet,
              testId: id,
            }))
          }
        }
      })
    }
  }, [id])



  return (
    <div className="test-instructions-container">
      {loading && <Loader />}
      <h1 className="header-1 test-instructions-header" id='Instructions'>
        Instructions for the Test
      </h1>
      <TestCommon
        test
        header={`Hey ${candidateProfileData?.first_name ? candidateProfileData?.first_name : localStorage.getItem("user_name")}, please read the instructions carefully and begin the test`}
        list={[
          "Try to answer all the questions to get a good rank on the scoreboard.",
          "Please ensure that your camera, mike, and speaker are working properly before starting the test.",
          "Utilize the 'Mark for Review' option during the exam to flag questions you'd like to revisit before final submission.",
          "Remember to manage your time effectively, as the clock will be ticking for each specific question, and make sure to submit your response before the allocated time runs out.",
          "After you have attempted all the questions, click the 'Submit Test' button on the review page to submit your answers.",
          "This is a proctored test. You will be required to grant permission for device functions such as screen sharing.",
          "Tab sharing and the use of multiple screens or monitors are strictly prohibited and will be detected during the test.",
          "Any detection of multiple faces during the test will be flagged and is not permitted.",
        ]}
        buttonText="start test"
        disabled={questions_set.length === 0}
        onClick={scheduleTest}
      />
    </div>
  );
};

export default TestInstructions;
