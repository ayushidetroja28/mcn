import React, { useEffect, useRef, useState } from 'react'
import TrainingTestWrapper from '../../../components/TrainingTestWrapper/TrainingTestWrapper';
import { useDispatch } from 'react-redux';
import { getSingleTrainingQuestion } from '../../../services/slices/trainingSlice';
import { ButtonComponent } from '../../../components';
import * as Icon from "react-feather";
import { CHECK, CLOSE, CORRECT, ERROR, RELOAD } from '../../../assets';

const QuestionLayout = ({ putApiCall, section, sectionIndex, subSectionIndex, setNextSection, subSectionType, active, isFullScreen }) => {//767*430
    let dummyData = section[sectionIndex].subSection[subSectionIndex]?.questions;
    const [mainSection, setMainSection] = useState(active === 0 ? true : false);
    const activeMain = useRef(active || 0);
    const [counter, setCounter] = useState(active || 0);
    const [form, setForm] = useState([]);
    const [activeQuestion, setActiveQuestion] = useState(form[active || 0]);
    const [disabledNext, setDisabledNext] = useState(true);
    const [visibleNext, setVisibleNext] = useState(false);
    const [answerRight, setAnswerRight] = useState();
    const [seeResult, setSeeResult] = useState(false);
    const dispatch = useDispatch();

    useEffect(() => {
        if (dummyData?.length > 0) {
            // console.log("-----------callcallcall");
            let a = [...dummyData];
            dummyData?.map((item, index) => {
                dispatch(getSingleTrainingQuestion({ id: item.id })).then((res) => {
                    Object.assign(a[index], res?.data?.response?.[0]);
                })
            })
            setForm(a);
            setActiveQuestion(a[active || 0]);
        }
    }, [dummyData])

    const checkOnRetry = () => {
        let b = [...section];
        b[sectionIndex].subSection[subSectionIndex].flag = "inprogress"
        section = b;
        let a = [...form]
        a.map((item, index) => {
            if (index === 0) {
                b[sectionIndex].subSection[subSectionIndex].questions[index].flag = "inprogress"
                item.falg = "inprogress";
            }
            b[sectionIndex].subSection[subSectionIndex].questions[index].flag = "pending"
            item.result = "";
            item.user_answer = null;
            item.falg = "pending";
        })
        activeMain.current = 0;
        active = 0;
        setForm(a);
        setCounter(0);
        setActiveQuestion(a[0]);
        setDisabledNext(true);
        setVisibleNext(false);
        setAnswerRight();
        setSeeResult(false);
    }

    const handleClick = (index) => {
        if (activeQuestion.question_type === "Single Choice") {
            setForm((p) => {
                let tmp = JSON.parse(JSON.stringify(p));
                tmp[counter].user_answer = [index];
                return tmp;
            });
            setDisabledNext(false);
        }
        if (activeQuestion.question_type === "Multiple Choice") {
            setForm((p) => {
                let tmp = JSON.parse(JSON.stringify(p));
                if (tmp[counter].user_answer) {
                    if (tmp[counter].user_answer.includes(index)) {
                        let tmpresponse = tmp[counter].user_answer.filter(
                            (data) => data !== index
                        );
                        tmp[counter].user_answer = tmpresponse;
                        return tmp;
                    }
                    if (!tmp[counter].user_answer.includes(index)) {
                        tmp[counter].user_answer.push(index);
                    }
                } else {
                    tmp[counter].user_answer = [index];
                }
                return tmp;
            });
            setDisabledNext(false);
        }
    };

    const clickOnSkip = (index) => {
        setForm((p) => {
            let tmp = JSON.parse(JSON.stringify(p));
            tmp[counter].result = "skip";
            return tmp;
        });
        handleNextClick(index);
    }

    const checkAnswer = () => {
        let options = activeQuestion.options;
        let correctAnswer = activeQuestion.answer;
        let userAnswer = form[counter].user_answer;
        let optionsObj = JSON.parse(options);
        let correctAnswers = JSON.parse(correctAnswer);

        // Get the keys from the options object
        let optionKeys = Object.keys(optionsObj);

        // Map userAnswer indices to option keys
        let userSelectedOptions = userAnswer.map(index => optionKeys[index]);

        // Sort both arrays for comparison
        correctAnswers.sort();
        userSelectedOptions.sort();
        // Compare the arrays
        let result = correctAnswers.length === userSelectedOptions.length &&
            correctAnswers.every((value, index) => value === userSelectedOptions[index]);
        setForm((p) => {
            let tmp = JSON.parse(JSON.stringify(p));
            tmp[counter].result = (result === true ? "right" : "wrong");
            return tmp;
        });
        setAnswerRight(result === true ? "right" : "wrong");
        if (result === true) {
            setVisibleNext(true)
        } else {
            setDisabledNext(true);
            setForm((p) => {
                let tmp = JSON.parse(JSON.stringify(p));
                tmp[counter].user_answer = null;
                return tmp;
            });
        }
        // return result;
    }

    const clickOnContinue = () => {
        subSectionType = "Video";
        let a = [...section];
        section[sectionIndex].subSection[subSectionIndex].questions?.map((item, index) => {
            a[sectionIndex].subSection[subSectionIndex].questions[index].flag = "completed";
        })
        a[sectionIndex].subSection[subSectionIndex].flag = "completed";
        section = a;
        setForm([]);
        setCounter();
        setActiveQuestion();
        setDisabledNext(true);
        setVisibleNext(false);
        setAnswerRight();
        setSeeResult(false);
        setNextSection();
    }
    const clickOnSkipQuiz = () => {
        subSectionType = "Video";
        let a = [...section];
        section[sectionIndex].subSection[subSectionIndex].questions?.map((item, index) => {
            a[sectionIndex].subSection[subSectionIndex].questions[index].flag = "skipped";
        })
        a[sectionIndex].subSection[subSectionIndex].flag = "completed";
        section = a;
        setForm([]);
        setCounter();
        setActiveQuestion();
        setDisabledNext(true);
        setVisibleNext(false);
        setAnswerRight();
        setSeeResult(false);
        setNextSection();
    }

    const handleNextClick = (index) => {
        let a = [...section];
        a[sectionIndex].subSection[subSectionIndex].questions[activeMain.current].flag = "completed";
        a[sectionIndex].subSection[subSectionIndex].questions[activeMain.current].user_answer = form[counter].user_answer;
        a[sectionIndex].subSection[subSectionIndex].questions[activeMain.current].result = form[counter].result;
        if (index < form.length) {
            a[sectionIndex].subSection[subSectionIndex].questions[activeMain.current + 1].flag = "inprogress";
            setVisibleNext(false);
            setActiveQuestion(form[index]);
            setDisabledNext(true);
            setCounter(index);
            setAnswerRight("");
        } else {
            a[sectionIndex].subSection[subSectionIndex].flag = "completed"
            setVisibleNext(true);
            setSeeResult(true);
            console.log("-----finish------", form);
        }
        activeMain.current = activeMain.current + 1;
        active = active + 1;
        section = a;
        putApiCall();
    };

    const totalAnswer = () => {
        let rightCount = 0;
        let wrongCount = 0;
        let skipCount = 0;

        form.forEach(question => {
            if (question.result === 'right') {
                rightCount++;
            } else if (question.result === 'wrong') {
                wrongCount++;
            } else if (question.result === 'skip') {
                skipCount++;
            }
        });
        return [rightCount, wrongCount, skipCount]
    }

    return (
        <div style={{ height: isFullScreen ? '100vh' : "430px", width: "auto", padding: isFullScreen ? '24px' : '0px' }} className='d-flex flex-column'>
            {mainSection === true ? <>
                <div className="take-training-question-container overflow-y-scroll">
                    <div className='p-2 d-flex flex-column'>
                        <h1 className="header-4 take-test-question">
                            {section[sectionIndex].subSection[subSectionIndex]?.subSectionTitle || "Section"}
                        </h1>
                        <h1 className="title-6 take-test-question mt-2">
                            {`Quiz | ${section[sectionIndex].subSection[subSectionIndex]?.questions?.length} question`}
                        </h1>
                        <h1 className="title-6 take-test-question mt-2">
                            {section[sectionIndex].subSection[subSectionIndex]?.subSectionDiscription || "Section"}
                        </h1>

                        <div className='d-flex gap-2 mt-5'>
                            <ButtonComponent
                                name="Start quiz"
                                backgroundColor="blue-blue"
                                onClick={() => setMainSection(false)}
                            /><ButtonComponent
                                variant="outline-primary"
                                name="Skip quiz"
                                backgroundColor="blue-blue"
                                onClick={() => clickOnSkipQuiz()}
                            />
                        </div>
                    </div>
                </div>
            </> : <>
                {seeResult === true ? <>
                    <div className="take-training-question-container overflow-y-scroll">
                        <div className='p-4 d-flex flex-column bg-primary bg-opacity-75 text-white'>
                            <h1 className="header-4 take-test-question">
                                Complete the quiz the see your results
                            </h1>
                            <h1 className="title-6 take-test-question">
                                {`You got ${totalAnswer()?.[0]} out of ${form?.length} correct.${totalAnswer()?.[2] > 0 ? ` ${totalAnswer()?.[2]} question is skipped.` : ''}`}
                            </h1>
                        </div>

                        <div className='mt-4 ms-4'>
                            {totalAnswer()?.[2] > 0 && <div>
                                <div className='d-flex'>
                                    <img src={RELOAD} height={16} className='my-auto' />
                                    <h1 className="header-5 take-test-question ms-2">
                                        What you skipped
                                    </h1>
                                </div>
                                {form?.map((item) => item?.result === "skip" && <h1 className="mt-3 ms-4 title-7 take-test-question text-secondary">
                                    {item?.question_text}
                                </h1>)}
                            </div>}
                            {totalAnswer()?.[0] > 0 && <div className='mt-4'>
                                <div className='d-flex'>
                                    <img src={CHECK} height={16} className='my-auto' />
                                    <h1 className="header-5 take-test-question ms-2">
                                        What you know
                                    </h1>
                                </div>
                                {form?.map((item) => item?.result === "right" && <h1 className="mt-3 ms-4 title-7 take-test-question text-secondary">
                                    {item?.question_text}
                                </h1>

                                )}
                            </div>}
                            {totalAnswer()?.[1] > 0 && <div className='mt-4'>
                                <div className='d-flex'>
                                    <img src={CLOSE} height={16} className='my-auto' />
                                    <h1 className="header-5 take-test-question ms-2">
                                        What you should review
                                    </h1>
                                </div>
                                {form?.map((item) => item?.result === "wrong" && <h1 className="mt-3 ms-4 title-7 take-test-question text-secondary">
                                    {item?.question_text}
                                </h1>
                                )}
                            </div>}
                        </div>
                    </div>
                    <div className="question-container-footer">
                        <div className="question-next-button-container">
                            <div className='d-flex gap-2'>
                                <ButtonComponent
                                    // disabled={disabledNext}
                                    name="Retry quiz"
                                    backgroundColor="blue-blue"
                                    variant="outline-primary"
                                    onClick={() => checkOnRetry()}
                                /><ButtonComponent
                                    name="Continue"
                                    backgroundColor="blue-blue"
                                    iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
                                    onClick={() => {
                                        clickOnContinue()
                                    }}
                                />
                            </div>


                        </div>
                    </div>
                </> : <>
                    <div className="take-training-question-container overflow-y-scroll">
                        {form.length !== 0 && (
                            <TrainingTestWrapper
                                user_answer={form[counter]?.user_answer}
                                activeQuestion={form[counter]}
                                question={counter}
                                onClick={handleClick}
                            />
                        )}
                        {answerRight === "right" ? <>
                            <div className='d-flex flex-column p-2 bg-success bg-opacity-50'>
                                {<div className='d-flex'><img height={16} src={CORRECT} className='my-auto' /><div className='header-4 ms-2'>
                                    Good job!
                                </div></div>}
                                {form[counter]?.right_answer_response && <div className='title-7 ms-4'>
                                    {form[counter]?.right_answer_response}
                                </div>}
                            </div>
                        </> : answerRight === "wrong" ? <>
                            <div className='d-flex flex-column p-2 bg-danger bg-opacity-50'>
                                {<div className='d-flex'><img src={ERROR} height={16} className='my-auto' /><div className='header-4 ms-2'>
                                    Incorrect answer!
                                </div></div>}
                                {form[counter]?.wrong_answer_response && <div className='title-7 ms-4'>
                                    {form[counter]?.wrong_answer_response}
                                </div>}
                            </div>
                        </> : <></>}
                    </div>
                    <div className="question-container-footer" style={{ marginTop: "0px" }}>
                        <div className="question-next-button-container">
                            {visibleNext ? <ButtonComponent
                                name={counter + 1 < form.length ? "Next" : "See result"}
                                backgroundColor="blue-blue"
                                iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
                                onClick={() => handleNextClick(counter + 1)}
                            /> : <div className='d-flex gap-2'>
                                <ButtonComponent
                                    disabled={disabledNext}
                                    name="Check answer"
                                    backgroundColor="blue-blue"
                                    onClick={() => checkAnswer()}
                                />
                                {/* <ButtonComponent
                                    variant="outline-primary"
                                    name="Skip"
                                    backgroundColor="blue-blue"
                                    onClick={() => clickOnSkip(counter + 1)}
                                /> */}
                            </div>}


                        </div>
                    </div>
                </>}
            </>}

        </div>
    )
}

export default QuestionLayout