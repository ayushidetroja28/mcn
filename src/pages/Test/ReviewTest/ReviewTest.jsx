import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Loader } from "../../../components";
import {
  ButtonPrimary,
  ButtonSecondary,
} from "../../../components/Buttons/Buttons";
import TestResultModal from "../../../components/Modal/TestResultsModal";
import { setCEPPlanId } from "../../../services/slices/cepSlice";
import {
  putTestResponseAndGetResult,
  setReviewData,
  updateCounter
} from "../../../services/slices/testSlice";
import "./ReviewTest.scss";

export default function ReviewTest() {
  const { id, instanceId } = useParams();
  const {
    questions_set,
    skills,
    remainingTestTime,
    questionTime,
    testId,
    questionCounter,
    questionSetWithIds,
    test_session_id,
    reviewQuestionSet,
    directlyCreateResponsePointer,
  } = useSelector((state) => state.test);
  const { cep_pointer, cep_plan_id } = useSelector((state) => state.cep);
  const [form, setForm] = useState(questions_set);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showLoader, setShowLoader] = useState(false);
  const [testModal, setTestModal] = useState(false);

  const createTestResponse = (method) => {
    setShowLoader(true);
    let tmp = {
      id: "",
      answer: [],
    };
    let skill_id = skills;
    let response = [];
    let total_marks = 0;
    let question_answered = 0;
    let question_not_answered = 0;
    form.forEach((question, index) => {
      let tmp_obj = { ...tmp };
      tmp_obj.id = question.id;
      tmp_obj.flagged = question.flagged ? question.flagged : false;
      tmp_obj.time_remaining = questionTime[index];
      tmp_obj.time = questions_set[index].time_limit;
      tmp_obj.all_skills = questions_set[index].skill;
      if (
        question.question_type === "Single Choice" ||
        question.question_type === "True/False" ||
        question.question_type === "Video" ||
        question.question_type === "Audio" ||
        question.question_type === "Multiple Choice" ||
        question.question_type === "Scenario" ||
        question.question_type === "Arrangement"
      ) {
        let tmp_arr = [];
        if (question.response) {
          question.response.forEach((response) => {
            tmp_arr.push(
              `option${response + (question.question_type === "Arrangement" ? 0 : 1)
              }`
            );
          });
        } else {
          tmp_arr = null;
        }
        tmp_obj.answer = tmp_arr;
      } else if (
        question.question_type === "Audio Recording" ||
        question.question_type === "Video Recording"
      ) {
        tmp_obj.answer = question.response ? question.response : null;
        tmp_obj.answer_text = question.answer_text ? question.answer_text : null;
      } else {
        tmp_obj.answer = question.response ? question.response : null;
      }
      response.push(tmp_obj);
    });
    let question_answer = response;
    form.forEach((data) => {
      total_marks += data.marks;
      if (data.response && data.response.length !== 0) {
        question_answered++;
      } else {
        question_not_answered++;
      }
    });

    let payload = {
      index: questionSetWithIds.length - 1,
      test_id: testId,
      question_answer,
      duration: remainingTestTime,
      total_marks,
      question_answered,
      question_not_answered,
      skill_id,
      test_session_id,
      cep_plan_id,
    };

    dispatch(putTestResponseAndGetResult(payload)).then((res) => {

      afterCompleteTest(res);

    })
  };

  const afterCompleteTest = (res) => {
    dispatch(setCEPPlanId(null));
    if (res?.redirect) {
      setTestModal(true);
      setShowLoader(false);
    } else {
      if (cep_pointer) {
        navigate("/cep_test_results");
        // document?.exitFullscreen();
      } else {
        // if (document?.fullscreenElement) {
        //   document?.exitFullscreen();
        // }
        navigate("/attempted_test/results/" + test_session_id);
      }
    }
  }

  const viewQuestion = (index) => {
    dispatch(updateCounter(index));
    navigate("/start_skill_test");
  };
  const onClickReview = (text) => {

    dispatch(setReviewData(text));
    if (id && instanceId) {
      navigate(`/start_skill_test/${id}/${instanceId}`);
    } else if (id) {
      navigate(`/start_skill_test/${id}`);
    } else {
      navigate("/start_skill_test");
    }
  };

  // useEffect(() => {
  //   if (directlyCreateResponsePointer) {
  //     createTestResponse();
  //   }
  // }, [directlyCreateResponsePointer]);

  // const [isFullscreen, setIsFullscreen] = useState(true);

  // Watch for fullscreenchange
  // useEffect(() => {
  //   function onFullscreenChange() {
  //     if (!Boolean(document.fullscreenElement)) {
  //       setIsFullscreen(false);
  //     }
  //   }
  //   document.addEventListener("fullscreenchange", onFullscreenChange);
  //   return () =>
  //     document.removeEventListener("fullscreenchange", onFullscreenChange);
  // }, []);

  // const [isTabVisible, setIsTabVisible] = useState(true);

  // const handleVisibilityChange = useCallback(() => {
  //   setIsTabVisible(document.visibilityState === "visible");
  // }, []);

  // useEffect(() => {
  //   document.addEventListener("visibilitychange", handleVisibilityChange);
  //   return () => {
  //     document.removeEventListener("visibilitychange", handleVisibilityChange);
  //   };
  // }, []);

  // useEffect(() => {
  //   if (!isTabVisible) {
  //     dispatch(directlyCreateResponse()).then(() => {
  //       createTestResponse();
  //     });
  //   }
  // }, [isTabVisible]);

  return (
    <div className="review-test-container">
      {showLoader && <Loader />}
      {testModal && (
        <TestResultModal
          header='Test Result'
          text="Your test is being evaluated and you will receive a notification once the evaluation is completed. The evaluation can be viewed under 'Attempted tests'."
          modal={testModal}
          onClick={() => {
            if (cep_pointer) {
              if (document.fullscreenElement) {
                document.exitFullscreen();
              }
              navigate("/profileview/personalInfo");
            } else {
              if (document.fullscreenElement) {
                document.exitFullscreen();
              }
              navigate("/test");
            }
          }}
        />
      )}
      {/* {!isFullscreen && (
        <ExitTestModal
          modal={!isFullscreen}
          setIsFullscreen={setIsFullscreen}
          createTestResponse={() => {
            createTestResponse();
          }}
        />
      )} */}
      <h1 className="header-1 review-test-main-header" id='review_question'>Review Questions</h1>
      <div style={{ marginBottom: '9rem' }}>
        <div className="review-test-wrapper">
          <div className="review-test-top-container">
            <div className="review-test-question-list-container">
              <div>
                <h1 className="header-2" id='attempted_question'>Questions Attempted</h1>
                <div className="review-test-question-list-sub-container">
                  {reviewQuestionSet?.map((response, index) => {
                    if (response.response) {
                      return (
                        <div
                          id={`review_${index + 1}`}
                          className="review-test-question-list-item attempted-question-button btn-text-3 responded"
                          key={index}
                        // onClick={() => viewQuestion(index)}
                        >
                          {index + 1}
                        </div>
                      );
                    }
                  })}
                </div>

              </div>
              <div className="review-test-question-container">
                <ButtonPrimary id='btn_review' title="Review" backgroundColor="blue-blue" onClick={(e) => onClickReview("attempted")} />
              </div>
            </div>
            <div className="review-test-question-list-container">
              <div>
                <h1 className="header-2" id='question_not_attempted'>Questions Not Attempted</h1>
                <div className="review-test-question-list-sub-container">
                  {reviewQuestionSet.map((response, index) => {
                    if (!response.response) {
                      return (
                        <div
                          id={`visited_${index + 1}`}
                          className={`review-test-question-list-item attempted-question-button btn-text-3 visited ${response.notFetched
                            ? "review-test-disable-pointer"
                            : null
                            }`}
                          key={index}
                        // onClick={() =>
                        //   response.notFetched
                        //     ? () => console.log("not fetched")
                        //     : viewQuestion(index)
                        // }
                        >
                          {index + 1}
                        </div>
                      );
                    }
                  })}
                </div>
              </div>
              <div className="review-test-question-container">
                <ButtonPrimary id='review_btn' title="Review" backgroundColor="blue-blue" onClick={(e) => onClickReview("not_attempted")} />
              </div>
            </div>
          </div>
          <div className="review-test-bottom-container">
            <div className="review-test-question-list-container">
              <div>
                <h1 className="header-2" id='header_q_partially_attempted'>Questions Partially Attempted</h1>
                <div className="review-test-question-list-sub-container">
                  {/* {reviewQuestionSet.map((response, index) => {
                  if (response.flagged) {
                    return (
                      <div
                        id={`question_flag_${index + 1}`}
                        className="review-test-question-list-item attempted-question-button btn-text-3 flagged"
                        key={index}
                        onClick={() => viewQuestion(index)}
                      >
                        {index + 1}
                      </div>
                    );
                  }
                })} */}
                </div>
              </div>
              <div className="review-test-question-container">
                <ButtonPrimary id='btn_Review_partially_attempted' title="Review" backgroundColor="blue-blue"
                // onClick={(e) => onClickReview("partially_attempted")} 
                />
              </div>
            </div>
            <div className="review-test-question-list-container">
              <div>
                <h1 className="header-2" id='question_flag'>Questions Flagged</h1>
                <div className="review-test-question-list-sub-container">
                  {reviewQuestionSet.map((response, index) => {
                    if (response.flagged) {
                      return (
                        <div
                          id={`question_flag_${index + 1}`}
                          className="review-test-question-list-item attempted-question-button btn-text-3 flagged"
                          key={index}
                        // onClick={() => viewQuestion(index)}
                        >
                          {index + 1}
                        </div>
                      );
                    }
                  })}
                </div>
              </div>
              <div className="review-test-question-container">
                <ButtonPrimary id='btn_review' title="Review" backgroundColor="blue-blue" onClick={(e) => onClickReview("flagged")} />
              </div>
            </div>
          </div>
        </div>

      </div>
      <div className="review-test-bottom">
        <div className="fixed-bottom">
          <div className="">
            <hr className="w-100 my-4" />
            <ButtonSecondary
              id='btn_submit'
              title="Submit"
              backgroundColor="blue-blue"
              onClick={() => createTestResponse()}
            />
          </div>
        </div>
      </div>


    </div>
  );
}
