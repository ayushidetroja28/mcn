import { useCallback, useEffect, useState } from "react";
import closeIcon from "../../../assets/images/survey/close@3x.png";
import rightArrow from "../../../assets/images/survey/right-arrow.png";
import AttemptedQuestion from "../../../components/AttemptedQuestions/AttemptedQuestions";
import QuestionCriteria from "../../../components/QuestionCriteria/QuestionCriteria";
import TakeTestWrapper from "../../../components/TakeTestWrapper/TakeTestWrapper";
import "../../Survey/TakeSurvey/TakeSurvey.css";
import "./TakeTest.css";
//
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Loader } from "../../../components";
import {
  ButtonPrimary,
  ButtonPrimaryOutlined,
  ButtonSecondary,
} from "../../../components/Buttons/Buttons";
import ExitTestModal from "../../../components/Modal/ExitTestModal";
import TestCommon from "../../../components/TestCommon/TestCommon";
import TestTimer from "../../../components/TestTimer/TestTimer";
import {
  directlyCreateResponse,
  getNewQuestion,
  getSignedURL,
  postTestResponse,
  putTestResponse,
  setDisabledNext,
  setNewQuestion,
  setResponseForm,
  setReviewQuestionSet,
  updateCounter
} from "../../../services/slices/testSlice";

export default function TakeTest(props) {
  const {
    loading,
    questionCounter,
    questions_set,
    skills,
    testTime,
    remainingTestTime,
    questionTime,
    questionSetWithIds,
    testId,
    test_session_id,
    next_array,
    disableNext,
    directlyCreateResponsePointer,
    reviewData,
    reviewQuestionSet,
  } = useSelector((state) => state.test);
  const { candidateProfileData } = useSelector((state) => state.auth);
  const { id } = useParams();

  const { cep_pointer, cep_plan_id } = useSelector((state) => state.cep);
  const dispatch = useDispatch();
  const [openModal, setOpenModal] = useState(false);
  const [openInstruction, setOpenInstructions] = useState(false);
  const [counter, setCounter] = useState(questionCounter);
  const [form, setForm] = useState(questions_set);
  const [activeQuestion, setActiveQuestion] = useState(form[counter]);
  const [attemptedQuestion, setAttemptedQuestion] = useState(0);
  const [remainingTime, setRemainingTime] = useState(testTime);
  const [getTime, setGetTime] = useState(false);
  const [showLoader, setShowLoader] = useState(false)
  const [init, setInit] = useState("first");
  const navigate = useNavigate();

  useEffect(() => {
    if (test_session_id) {
      // createTestResponse("PUT");
    } else {
      createTestResponse("POST");
    }
  }, []);

  useEffect(() => {
    setCounter(questionCounter);
    dispatch(setDisabledNext(false));
  }, [questionCounter]);

  function findFirstEmptyIndex(data) {
    for (let i = 0; i < data.length; i++) {
      // Check if the object has only the 'id' field or is missing essential fields like 'question'
      if (Object.keys(data[i]).length === 1 && data[i].id) {
        return i;
      }
    }
    return -1; // Return -1 if no empty object is found
  }

  useEffect(() => {
    if (
      attemptedQuestion !== 0 &&
      findFirstEmptyIndex(form) > 0
    ) {
      dispatch(
        getNewQuestion({
          id: [questionSetWithIds[findFirstEmptyIndex(form)]],
          questionTime,
          form,
          counter: findFirstEmptyIndex(form),
          next_array,
        })
      ).then(() => {
        dispatch(setDisabledNext(false));
      });
    } else {
      setResponseForm(form);
    }
  }, [questionSetWithIds]);


  useEffect(() => {
    if (questions_set?.length > 0) {

      let a = [];
      questionSetWithIds?.map((item, index) => {
        if (index >= questions_set?.length) {
          a.push({ id: item })
        } else {
          a.push(questions_set[index]);
        }
      })

      setForm(a);
    }
  }, [questions_set]);

  useEffect(() => {
    if (reviewData) {
      handleReviewQuestion();
    }
  }, [reviewData])

  const handleReviewQuestion = () => {
    for (let i = 0; i < reviewQuestionSet?.length; i++) {
      if (reviewData === "attempted") {
        if (reviewQuestionSet[i].response) {
          setCounter(i);
          break;
        }
      } else if (reviewData === "not_attempted") {
        // if (!reviewQuestionSet[i].response && !reviewQuestionSet[i].notFetched) {
        if (!reviewQuestionSet[i].response) {
          setCounter(i);
          break;
        }
      } else if (reviewData === "flagged") {
        if (reviewQuestionSet[i].flagged) {
          setCounter(i);
          break;
        }
      }
    };
  }

  useEffect(() => {
    setActiveQuestion(form[counter]);
  }, [counter, form]);

  useEffect(() => {
    createQuestionSetForReview();
  }, [form]);

  const handleClick = (index) => {
    if (
      activeQuestion.question_type === "Single Choice" ||
      (activeQuestion.question_type === "Scenario" &&
        activeQuestion.type !== "multiple_choice") ||
      activeQuestion.question_type === "Fill in the Blanks" ||
      activeQuestion.question_type === "True/False" ||
      (activeQuestion.question_type === "Video" &&
        activeQuestion.type !== "multiple_choice") ||
      (activeQuestion.question_type === "Audio" &&
        activeQuestion.type !== "multiple_choice")
    ) {
      setForm((p) => {
        let tmp = JSON.parse(JSON.stringify(p));
        tmp[counter].response = [index];
        return tmp;
      });

    }
    if (
      activeQuestion.question_type === "Multiple Choice" ||
      (activeQuestion.question_type === "Scenario" &&
        activeQuestion.type === "multiple_choice") ||
      (activeQuestion.question_type === "Video" &&
        activeQuestion.type === "multiple_choice") ||
      (activeQuestion.question_type === "Audio" &&
        activeQuestion.type === "multiple_choice")
    ) {
      setForm((p) => {
        let tmp = JSON.parse(JSON.stringify(p));
        if (tmp[counter].response) {
          if (tmp[counter].response.includes(index)) {
            let tmpresponse = tmp[counter].response.filter(
              (data) => data !== index
            );
            tmp[counter].response = tmpresponse;
            return tmp;
          }
          if (!tmp[counter].response.includes(index)) {
            tmp[counter].response.push(index);
          }
        } else {
          tmp[counter].response = [index];
        }
        return tmp;
      });
    }
  };

  const onTick = (remainingTime) => {
    setForm((p) => {
      let tmp = JSON.parse(JSON.stringify(p));
      tmp[counter].remainingTime = remainingTime;
      return tmp;
    });
  };

  const handleChange = (response) => {
    let answer = null;
    // setDisableNext(true);
    if (
      activeQuestion.question_type === "Audio Recording" ||
      activeQuestion.question_type === "Video Recording"
    ) {
      dispatch(
        getSignedURL({
          tag: "questions",
          filename: `recording-response-${testId}.${activeQuestion.question_type === "Audio Recording" ? "mp3" : "mp4"
            }`,
        })
      ).then((resData) => {
        let urlData = resData?.data?.response?.generated_url;
        if (resData?.data?.statusCode === 200) {
          axios.put(urlData, response, {
            headers: {
              'Content-Type': "application/octet-stream",
            }
          }).then(() => {
            answer = urlData?.split("?")[0];
            setForm((p) => {
              let tmp = JSON.parse(JSON.stringify(p));
              tmp[counter].response = answer;
              return tmp;
            });
            dispatch(setDisabledNext(false));
          }).catch(error => {

            console.error('Error uploading file to S3:', error);
          });
        }

      });
    } else if (
      activeQuestion.question_type === "Diagram"
    ) {
      dispatch(getSignedURL({ tag: "questions", filename: `diagram-response-${testId}.xml`, })).then((resData) => {
        let urlData = resData?.data?.response?.generated_url;
        if (resData?.data?.statusCode === 200) {
          axios.put(urlData, response, { headers: { "Content-Type": "application/octet-stream" } }).then(() => {
            answer = urlData?.split("?")[0];
            setForm((p) => {
              let tmp = JSON.parse(JSON.stringify(p));
              tmp[counter].response = answer;
              return tmp;
            });
            dispatch(setDisabledNext(false));
          }).catch(error => {
            console.error('Error uploading file to S3:', error);
          });
        }

      });
    } else {
      answer = response;
      setForm((p) => {
        let tmp = JSON.parse(JSON.stringify(p));
        tmp[counter].response = answer;
        return tmp;
      });
      dispatch(setDisabledNext(false));
    }
    // setDisableNext(false);
  };

  const onAudioEnd = (response) => {
    setInit("end");
    if (
      activeQuestion.question_type === "Audio Recording" ||
      activeQuestion.question_type === "Video Recording"
    ) {
      setForm((p) => {
        let tmp = JSON.parse(JSON.stringify(p));
        tmp[counter].answer_text = response;
        return tmp;
      });
      // dispatch(setDisabledNext(false));  
    }
    // setDisableNext(false);
  };

  const handleFillInput = (index, response) => {
    let tmp_arr = [];
    setForm((p) => {
      let tmp = JSON.parse(JSON.stringify(p));
      if (tmp[counter].response) {
        tmp_arr = tmp[counter].response;
        tmp_arr[index] = response;
        tmp[counter].response = tmp_arr;
      } else {
        tmp_arr[index] = response;
        tmp[counter].response = tmp_arr;
      }
      return tmp;
    });
  };

  const handleLogoInput = (response, index) => {
    setForm((p) => {
      let tmp = JSON.parse(JSON.stringify(p));
      if (!tmp[counter].response) {
        tmp[counter].response = [];
      }
      tmp[counter].response[index] = response;
      return tmp;
    });
  };




  const handleNextClick = (index) => {
    setInit("next");

    if (index < form.length) {
      if (reviewData) {
        for (let i = 0; i < form?.length; i++) {

          if (counter < i) {
            if (reviewData === "attempted") {
              const lastIndex = form.length - 1 - form.slice().reverse().findIndex(item => item.response !== undefined);
              if (lastIndex === index - 1) {
                dispatch(setResponseForm(form));
                navigate("/start_skill_test/test/review/" + id);
              }
              if (form[i].response) {
                setCounter(i);
                setAttemptedQuestion(i);
                break;
              }
            } else if (reviewData === "not_attempted") {
              const lastIndex = form.length - 1 - form.slice().reverse().findIndex(item => item.response === undefined);
              dispatch(setResponseForm(form));
              if (lastIndex === index - 1) {
                navigate("/start_skill_test/test/review/" + id);
              }

              if (!form[i].response) {
                setCounter(i);
                setAttemptedQuestion(i);
                break;
              }
            } else if (reviewData === "flagged") {
              const lastIndex = form.length - 1 - form.slice().reverse().findIndex(item => item.flagged !== undefined);
              if (lastIndex === index - 1) {
                dispatch(setResponseForm(form));
                navigate("/start_skill_test/test/review/" + id);
              }
              if (form[i].flagged) {
                setCounter(i);
                setAttemptedQuestion(i);
                break;
              }
            }
          }
        };
      } else {
        if (questionSetWithIds.length !== questions_set.length) {
          dispatch(setDisabledNext(true));
        }

        dispatch(updateCounter(index));
        if (attemptedQuestion < index) {
          setAttemptedQuestion(index);
        }
      }
    } else {
      dispatch(setResponseForm(form));
      navigate("/start_skill_test/test/review/" + id);
    }

  };

  const questionBack = (index) => {
    if (reviewData) {
      dispatch(updateCounter(index));
    } else {
      if (index < counter || index <= attemptedQuestion) {
        dispatch(updateCounter(index));
      }
    }
  };

  const createTestResponse = (method) => {
    let tmp = {
      id: "",
      answer: [],
    };
    let skill_id = skills;
    let response = [];
    let total_marks = 0;
    let question_answered = 0;
    let question_not_answered = 0;
    questionSetWithIds.forEach((id, index) => {
      let tmp_obj = {};
      if (form[index]) {
        tmp_obj = { ...tmp };
        tmp_obj.id = form[index]?.id;
        tmp_obj.flagged = form[index]?.flagged ? form[index]?.flagged : false;
        tmp_obj.time_remaining = questionTime[index]
          ? questionTime[index]
          : null;
        tmp_obj.time = questions_set?.[index]?.time_limit || 0;
        tmp_obj.all_skills = questions_set[index]?.skill || [];
        if (
          form[index].question_type === "Single Choice" ||
          form[index].question_type === "True/False" ||
          form[index].question_type === "Video" ||
          form[index].question_type === "Audio" ||
          form[index].question_type === "Multiple Choice" ||
          form[index].question_type === "Scenario" ||
          form[index].question_type === "Arrangement"
        ) {
          let tmp_arr = [];
          if (form[index]?.response) {
            form[index]?.response.forEach((response) => {
              tmp_arr.push(
                `option${response +
                (form[index].question_type === "Arrangement" ? 0 : 1)
                }`
              );
            });
          } else {
            tmp_arr = null;
          }
          tmp_obj.answer = tmp_arr;
        } else if (
          form[index].question_type === "Audio Recording" ||
          form[index].question_type === "Video Recording"
        ) {
          tmp_obj.answer = form[index]?.response ? form[index]?.response : null;
          tmp_obj.answer_text = form[index]?.answer_text ? form[index]?.answer_text : null;
        } else {
          tmp_obj.answer = form[index]?.response ? form[index]?.response : null;
        }
        response.push(tmp_obj);

      } else {

        tmp_obj = {};
        tmp_obj.id = id;
        tmp_obj.flagged = false;
        tmp_obj.time_remaining = null;
        tmp_obj.time = null;
        tmp_obj.answer = null;
        tmp_obj.time_remaining = null;
        response.push(tmp_obj);
      }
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
      index: counter,
      test_id: testId,
      question_answer,
      duration: remainingTestTime,
      total_marks,
      question_answered,
      question_not_answered,
      skill_id,
      test_session_id,
    };
    if (cep_pointer) {
      payload.cep_plan_id = cep_plan_id;
    }
    if (method) {
      if (directlyCreateResponsePointer) {
        payload.index = questionSetWithIds.length - 1;
      }
      submitResponse(method, payload);
    } else {
      handleReview();
    }
  };

  const submitResponse = (method, payload) => {

    if (method === "POST") {
      if (cep_plan_id) {
        payload.cep_plan_id = cep_plan_id;
      }
      dispatch(postTestResponse(payload));
    }
    if (method === "PUT") {
      payload.test_session_id = test_session_id;
      if (cep_plan_id) {
        payload.cep_plan_id = cep_plan_id;
      }
      dispatch(putTestResponse(payload));
    }
  };

  const createQuestionSetForReview = () => {
    let tmp = [];
    questionSetWithIds.forEach((data, index) => {
      let tmp_obj = {};
      tmp_obj.flagged = form[index]?.flagged;
      tmp_obj.response = form[index]?.response;
      if (form?.length > index) {
        tmp_obj.notFetched = false;
      } else {
        tmp_obj.notFetched = true;
      }
      tmp.push(tmp_obj);
    });
    dispatch(setReviewQuestionSet(tmp));
  };


  const handleReview = (index) => {
    dispatch(setResponseForm(form));
    navigate("/start_skill_test/test/review/" + id);
  };

  const flagQuestion = (value) => {
    setForm((p) => {
      let tmp = JSON.parse(JSON.stringify(p));
      tmp[counter].flagged = value;
      return tmp;
    });

  };

  useEffect(() => {
    if (counter !== questions_set.length - 1) {
      if (questionTime[counter] === "00:00:00" && !next_array[counter]) {
        dispatch(setNewQuestion(next_array, questionCounter));
        dispatch(updateCounter(counter + 1));
        setAttemptedQuestion(counter + 1);
      }
    }
  }, [questionTime]);

  useEffect(() => {
    if (attemptedQuestion !== 0) {
      createTestResponse("PUT");
    }
    setForm((p) => {
      let tmp = JSON.parse(JSON.stringify(p));
      tmp[counter].visited = true;
      return tmp;
    });

  }, [attemptedQuestion]);


  // const [isFullscreen, setIsFullscreen] = useState(!props.navOpen);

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
  //   document.addEventListener("click", (e) => { });
  //   return () => {
  //     document.removeEventListener("click", () => { });
  //   };
  // }, []);

  // useEffect(() => {
  //   if (!isTabVisible) {
  //     dispatch(directlyCreateResponse()).then(() => {
  //       createTestResponse();
  //     });
  //   }
  // }, [isTabVisible]);

  // useEffect(() => {
  //   setIsFullscreen(
  //     !(
  //       props.navOpen1 ||
  //       props.navOpen2 ||
  //       props.navOpen3 ||
  //       props.navOpen4 ||
  //       props.navOpen5 ||
  //       props.navOpen6 ||
  //       props.navOpen7 ||
  //       props.navOpen8 ||
  //       props.navOpen9 ||
  //       props.navOpen10
  //     )
  //   );
  // }, [
  //   props.navOpen1,
  //   props.navOpen2,
  //   props.navOpen3,
  //   props.navOpen4,
  //   props.navOpen5,
  //   props.navOpen6,
  //   props.navOpen7,
  //   props.navOpen8,
  //   props.navOpen9,
  //   props.navOpen10,
  // ]);

  useEffect(() => {
    setShowLoader(directlyCreateResponsePointer)
  }, [directlyCreateResponsePointer])

  return (
    <>
      {showLoader && <Loader />}
      {loading && <Loader />}
      {form.length > 0 && (
        <div className="take-survey-container take-test-container">
          {/* {!isFullscreen && (
            <ExitTestModal
              modal={!isFullscreen}
              setIsFullscreen={(data) => {
                props.setNavOpen1(false)
                props.setNavOpen2(false)
                props.setNavOpen3(false)
                props.setNavOpen4(false)
                props.setNavOpen5(false)
                props.setNavOpen6(false)
                props.setNavOpen7(false)
                props.setNavOpen8(false)
                props.setNavOpen9(false)
                props.setNavOpen10(false)
                setIsFullscreen(data)
              }}
              createTestResponse={() => {
                dispatch(directlyCreateResponse()).then(() => {
                  createTestResponse();
                });
              }}
            />
          )} */}
          {openModal && (
            <div className="take-test-confirmation-modal">
              <div className="take-test-confirmation-container">
                <div className="take-test-modal-close-icon-container">
                  <img
                    id='close_btn'
                    className="take-test-modal-close-icon-image"
                    src={closeIcon}
                    alt="close icon"
                    onClick={() => setOpenModal(false)}
                  />
                </div>
                <div className="take-test-modal-text-container">
                  <h1 className="header-2 take-test-modal-header" id='modal_header'>
                    Are you sure you want to submit the test.
                  </h1>
                  <div className="share-form-button-container take-test-button-container">
                    <div className="share-form-cancel-button-container">
                      <ButtonPrimaryOutlined
                        title="no"
                        id='btn_no'
                        backgroundColor="blue-blue"
                        onClick={() => {
                          setOpenModal(false);
                        }}
                      />
                    </div>
                    <div className="share-form-share-button-container">
                      <ButtonPrimary
                        id='btn_yes'
                        title="yes, submit"
                        backgroundColor="blue-blue"
                        onClick={() => {
                          createTestResponse();
                          setOpenModal(false);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {openInstruction && (
            <div className="open-instructions-container">
              <div className="open-instructions-wrapper">
                <img
                  id='close_btn_instruction'
                  src={closeIcon}
                  alt="close icon"
                  className="open-instructions-close-icon take-test-modal-close-icon-image"
                  onClick={() => setOpenInstructions(false)}
                />
                <TestCommon
                  test
                  header={`Hey ${candidateProfileData?.first_name ? candidateProfileData?.first_name : localStorage.getItem("user_name")}, please read the instructions carefully and begin the test`}
                  list={[
                    "Try to answer all the questions to get a good rank on score board.",
                    "Please ensure that your camera, mike and speaker are working properly before starting the test.",
                    "Utilize the 'Mark for Review' option during the exam to flag questions you'd like to revisit before final submission.",
                    "Remember to manage your time effectively, as the clock will be ticking for each specific question, and make sure to submit your response before the allocated time runs out.",
                    "After you have attempted all the questions, click the 'Submit Test' button on review page to submit your answers..",
                    "If you exit full screen or change tabs, your test will be automatically submitted.",
                  ]}
                  buttonText="close"
                  onClick={() => setOpenInstructions(false)}
                />
              </div>
            </div>
          )}
          <div className="take-test-question-container">
            {form.length !== 0 && (
              <TakeTestWrapper
                init={init}
                response={activeQuestion?.response}
                activeQuestion={activeQuestion}
                question={counter}
                next_array={next_array}
                questionTime={questionTime}
                onTick={onTick}
                onClick={
                  remainingTestTime === "00:00:00" ? () => { } : handleClick
                }
                onChange={
                  remainingTestTime === "00:00:00" ? () => { } : handleChange
                }
                handleLogoInput={
                  remainingTestTime === "00:00:00" ? () => { } : handleLogoInput
                }
                handleFlag={
                  remainingTestTime === "00:00:00" ? () => { } : flagQuestion
                }
                handleFillInput={
                  remainingTestTime === "00:00:00" ? () => { } : handleFillInput
                }
                onAudioEnd={
                  remainingTestTime === "00:00:00" ? () => { } : onAudioEnd
                }
              />
            )}
            <div className="take-survey-legends-navigation take-test-legends-navigation">
              <TestTimer
                getTime={getTime}
                setRemainingTime={setRemainingTime}
                onComplete={() => {
                  dispatch(directlyCreateResponse()).then(() => {
                    createTestResponse();
                  });
                }}
              />
              <QuestionCriteria />
              <AttemptedQuestion
                currentQuestion={counter}
                attemptedQuestion={attemptedQuestion}
                questionCount={form.length}
                form={form}
                openInstructions={() => setOpenInstructions(true)}
                onClick={questionBack}
                showInstructions={true}
              />
            </div>
          </div>
          <div className="question-container-footer">
            <div className="question-next-button-container">
              <ButtonSecondary
                id='btn_next'
                disabled={disableNext}
                title="next"
                backgroundColor="blue-blue"
                frontImage={rightArrow}
                onClick={() => handleNextClick(counter + 1)}
              />
            </div>
            <div className="question-share-button-container">
              <ButtonSecondary
                id='btn_review'
                title="Review"
                backgroundColor="blue-blue"
                onClick={() => {
                  handleReview(counter + 1);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
