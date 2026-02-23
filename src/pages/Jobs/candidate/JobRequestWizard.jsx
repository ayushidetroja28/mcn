import React, { useEffect, useRef, useState } from 'react'
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { CEP_NOT_DONE, STEP1, STEP2, STEP3, STEP4 } from "../../../assets";


const JobRequestWizard = ({ data }) => {
    const [count, setCount] = useState(1);
    const [color1, setColor1] = useState("disable");
    const [color2, setColor2] = useState("disable");
    const [color3, setColor3] = useState("disable");
    const [color4, setColor4] = useState("disable");
    const [color5, setColor5] = useState("disable");
    const [text, setText] = useState("");
    const [text1, setText1] = useState("");
    const [text2, setText2] = useState("");
    const [text3, setText3] = useState("");
    const [text4, setText4] = useState("");
    const [testInstanceID, setTestInstanceID] = useState("");
    const [interviewInstanceID, setInterviewInstanceID] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        if (data) {
            if (data?.cep === "pending" || data?.onboarded === "pending") {
                setColor1("orange");
                setText1("Goal based CEP is being created");
                setCount(1);
            } else if (data?.cep === "done") {
                setColor1("green");
                setText1("Goal based CEP is created");
                setCount(2);
                if (data?.test === "pending") {
                    setColor2("orange");
                    setText2("Take Test");
                } else if (data?.test === "done") {
                    setColor2("green");
                    setText2("Test completed");
                    setTestInstanceID(data?.test_instance_id);
                    setCount(3);
                    if (data?.interview === "pending") {
                        setText3("Schedule interview");
                        setColor3("orange");
                        if (data?.interview_instance_id) {
                            setText3("Interview scheduled");
                            setInterviewInstanceID(data?.interview_instance_id);
                        }
                    } else if (data?.interview === "done") {
                        setText3("Interview completed");
                        setColor3("green");
                        setColor4("orange");
                        setInterviewInstanceID(data?.interview_instance_id);
                        setCount(4);
                        setText4("Customized CEP is being created");
                    }
                }
            }
        }

    }, [data])

    const cursorCSS = (c_count) => c_count === count ? 'cursor-pointer' : '';
    const clickOnTest = () => {
        if (count === 2) {
            if (testInstanceID) {
                navigate("/cep_test_results");
            } else {
                navigate("/cep_test_generation");
            }
        }
    }

    const clickOnInterview = () => {
        if (count === 3) {
            if (interviewInstanceID) {
                navigate("/interview/overview");
            } else {
                navigate("/cep_test_results");
            }
        }
    }

    const d1Ref = useRef(null);
    const d2Ref = useRef(null);
    const d3Ref = useRef(null);
    const d4Ref = useRef(null);
    const lineRef = useRef([]);

    const getOffset = (el) => {
        const rect = el.getBoundingClientRect();
        return {
            left: rect.left + window.pageXOffset,
            top: rect.top + window.pageYOffset,
            width: rect.width || el.offsetWidth,
            height: rect.height || el.offsetHeight
        };
    }

    const connect = (div1, div2, color, thickness, index) => {
        const off1 = getOffset(div1);
        const off2 = getOffset(div2);

        const x1 = off1.left + off1.width;
        const y1 = off1.top + off1.height;

        const x2 = off2.left + off2.width;
        const y2 = off2.top;

        const length = Math.sqrt(((x2 - x1) * (x2 - x1)) + ((y2 - y1) * (y2 - y1)));
        const dummyL = length - 44;

        const cx = ((x1 + x2) / 2) - (length / 2);
        const cy = ((y1 + y2) / 2) - (thickness / 2);

        const angle = 180;

        if (!lineRef.current[index]) {
            const line = document.createElement("div");
            line.style.position = 'absolute';
            line.style.padding = '0px';
            line.style.margin = '0px';
            line.style.height = `${thickness}px`;
            line.style.backgroundColor = color;
            line.style.lineHeight = '1px';
            lineRef.current[index] = line;
            document.body.appendChild(line);
        }

        const line = lineRef.current[index];
        line.style.left = `${cx}px`;
        line.style.top = `${cy}px`;
        line.style.width = `${dummyL}px`;
        line.style.transform = `rotate(${angle}deg)`;
    }

    const updateLinePosition = () => {
        if (data?.test === "done") {
            if (d1Ref.current && d2Ref.current) {
                connect(d1Ref.current, d2Ref.current, 'green', 3, 0);
            }
        }
        if (data?.interview === "done") {
            if (d2Ref.current && d3Ref.current) {
                connect(d2Ref.current, d3Ref.current, 'green', 3, 1);
                // connect(d3Ref.current, d4Ref.current, 'green', 3, 2);
            }
        }
    }

    useEffect(() => {
        updateLinePosition();
        const container = document.getElementById("scroll-container");
        if (container) {
            container.addEventListener('scroll', updateLinePosition);
        }
        window.addEventListener('resize', updateLinePosition);

        return () => {
            if (container) {
                container.removeEventListener('scroll', updateLinePosition);
            }
            window.removeEventListener('resize', updateLinePosition);
            lineRef.current.forEach(line => {
                if (line) {
                    document.body.removeChild(line);
                }
            });
        };
    }, [data]);

    return (
        <div className='cep-wizard'>

            <div className='margin-x-cep-wizard'>
                <div className='position-relative'>
                    <hr className='hr-green mx-5' />

                    <div className='top-0 bottom-50 w-100 position-absolute d-flex justify-content-between align-items-center cep-wizard'>

                        <div className={`d-flex flex-column step-name-cep cep-wizard-text-${color1} ${cursorCSS(1)}`}>
                            <div id='d1' ref={d1Ref} className={`text-center d-flex justify-content-center align-items-center m-auto wizard-${color1}`}>1</div>
                        </div>
                        <div onClick={() => clickOnTest()} className={`d-flex flex-column step-name-cep cep-wizard-text-${color2} ${cursorCSS(2)}`}>
                            <div id='d2' ref={d2Ref} className={`text-center d-flex justify-content-center align-items-center m-auto wizard-${color2}`}>2</div>
                        </div>

                        <div onClick={() => clickOnInterview()} className={`d-flex flex-column step-name-cep cep-wizard-text-${color3} ${cursorCSS(3)}`}>
                            <div id='d3' ref={d3Ref} className={`text-center d-flex justify-content-center align-items-center m-auto wizard-${color3}`}>3</div>
                        </div>
                        <div className={`d-flex flex-column step-name-cep cep-wizard-text-${color4} ${cursorCSS(4)}`}>
                            <div id='d4' ref={d4Ref} className={`text-center d-flex justify-content-center align-items-center m-auto wizard-${color4}`}>4</div>
                        </div>

                        <div className={`d-flex flex-column step-name-cep cep-wizard-text-${color5} ${cursorCSS(5)}`}>
                            <div id='d4' ref={d4Ref} className={`text-center d-flex justify-content-center align-items-center m-auto wizard-${color5}`}>5</div>
                        </div>
                    </div>
                </div>
                <div className=' d-flex justify-content-between align-items-center  mt-4'>

                    <div className={`d-flex flex-column cep-wizard-text-${color1} ${cursorCSS(1)}`}>
                        <div className='mb-1 step-name-cep'>Interest Received</div>
                        <div className='step'>Step-1</div>
                    </div>
                    <div className={`d-flex flex-column cep-wizard-text-${color2} ${cursorCSS(2)}`}>
                        <div className='mb-1 step-name-cep'>Initial Screening</div>
                        <div className='step'>Step-2</div>
                    </div>
                    <div className={`d-flex flex-column cep-wizard-text-${color3} ${cursorCSS(3)}`}>
                        <div className='mb-1 step-name-cep'>Technical Interview</div>
                        <div className='step'>Step-3</div>
                    </div>
                    <div className={`d-flex flex-column cep-wizard-text-${color3} ${cursorCSS(4)}`}>
                        <div className='mb-1 step-name-cep'>Final Interview</div>
                        <div className='step'>Step-4</div>
                    </div>
                    <div className={`d-flex flex-column cep-wizard-text-${color4} ${cursorCSS(5)}`}>
                        <div className='mb-1 step-name-cep'>Offer</div>
                        <div className='step'>Step-5</div>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default JobRequestWizard