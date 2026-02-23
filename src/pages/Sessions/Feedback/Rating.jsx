import React from 'react';
import FeedbackSlider from '../../../components/FeedbackSlider/FeedbackSlider';
import { Col, Row } from 'reactstrap';

const Rating = ({ data, setValue1, setValue2, setValue3, setValue4, setValue5, setValue6, setValue7, setQAsked, setQAnswered }) => {


    return (
        <div>
            <h4 className='fw-bold'>Rating</h4>
            {/* <hr /> */}

            <div>
                <div style={{ marginLeft: "20px" }}>
                    <Row>
                        <Col lg='6' md='12'>
                            {<div style={{ marginTop: "50px", width: "350px" }}>
                                <FeedbackSlider setValue={setValue1} name={"Communication Skills"} defaultValue={0} />
                            </div>}
                        </Col>
                        <Col lg='6' md='12'>
                            {<div style={{ marginTop: "50px", width: "350px" }}>
                                <FeedbackSlider setValue={setValue2} name={'Problem Solving'} defaultValue={0} />
                            </div>}
                        </Col>
                        <Col lg='6' md='12'>
                            {<div style={{ marginTop: "50px", width: "350px" }}>
                                <FeedbackSlider setValue={setValue3} name={'Technical Skills'} defaultValue={0} />
                            </div>}
                        </Col>
                        <Col lg='6' md='12'>
                            {<div style={{ marginTop: "50px", width: "350px" }}>
                                <FeedbackSlider setValue={setValue6} name={"Technical Proficiency"} defaultValue={0} />
                            </div>}
                        </Col>
                        <Col lg='6' md='12'>
                            {<div style={{ marginTop: "50px", width: "350px" }}>
                                <FeedbackSlider setValue={setValue4} name={"Confidence"} defaultValue={0} />
                            </div>}

                        </Col>
                        <Col lg='6' md='12'>
                            {<div style={{ marginTop: "50px", width: "350px" }}>
                                <FeedbackSlider setValue={setValue7} name={"Soft Skills"} defaultValue={0} />
                            </div>}
                        </Col>
                    </Row>
                </div>

                <div className='d-flex mt-5'>
                    <div className='d-flex flex-column'>
                        <label>
                            Question Asked
                        </label>
                        <input
                            style={{ height: "50px", width: "200px" }}
                            className='other-feedback-2'
                            control="input"
                            type="number"
                            placeholder='Question Asked'
                            // value={subItem}
                            onChange={(e) => setQAsked(e.target.value)}
                        />
                    </div>
                    <div className='d-flex flex-column'>
                        <label>
                            Question Answered
                        </label>
                        <input
                            style={{ height: "50px", width: "200px" }}
                            className='ms-1 other-feedback-2'
                            control="input"
                            type="number"
                            placeholder='Question Answered'
                            // value={subItem}
                            onChange={(e) => setQAnswered(e.target.value)}
                        />
                    </div>
                    {/* <div className='d-flex flex-column'>
                        <label>
                            Soft Skills Score
                        </label>
                        <input
                            style={{ height: "50px", width: "200px" }}
                            className='ms-1 other-feedback-2'
                            control="input"
                            type="number"
                            placeholder='Soft Skills Score'
                            // value={subItem}
                            onChange={(e) => setValue7(e.target.value)}
                        />
                    </div> */}
                </div>
                {<div style={{ marginTop: "20px" }} className="other-feedback-textarea">
                    <textarea placeholder="Overall feedback" key="random1" name="displayName" className="other-feedback mt-2" onChange={(e) => setValue5(e.target.value)} />
                </div>}
            </div>





        </div>

    )
}

export default Rating