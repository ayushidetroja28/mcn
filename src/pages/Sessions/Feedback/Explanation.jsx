import React, { useState } from 'react'
import { Button, Card, Col, Input, Row } from 'reactstrap'
import ImprovementModal from './ImprovementModal';

const Explanation = ({ setTSExplanation, setRAExplanation, setScoreExplanation, setTFExplanation, setCSExplanation, setPSExplanation, setConfidenceExplanation }) => {



    return (
        <div className='improvement-data'>
            <div className='d-flex justify-content-between'>
                <h4 className='fw-bold'>Explanation Area</h4>
            </div>
            {/* <hr /> */}
            <Row className='mt-2'>
                <Col md="12" lg="6" className='mt-2'>
                    <div className='label'>Rating Explanation</div>
                    <Input
                        style={{ fontSize: "12px", minHeight: "75px", width: "400px" }}
                        control="input"
                        type="textarea"
                        label={'Rating Explanation'}
                        // value={question}
                        onChange={(e) => setRAExplanation(e.target.value)}
                    />
                </Col>
                <Col md="12" lg="6" className='mt-2'>
                    <div className='label'>Score Explanation</div>
                    <Input
                        style={{ fontSize: "12px", minHeight: "75px", width: "400px" }}
                        control="input"
                        type="textarea"
                        label={'Score Explanation'}
                        // value={question}
                        onChange={(e) => setScoreExplanation(e.target.value)}
                    />
                </Col>
                <Col md="12" lg="6" className='mt-2'>
                    <div className='label'>Technical Skills Explanation</div>
                    <Input
                        style={{ fontSize: "12px", minHeight: "75px", width: "400px" }}
                        control="input"
                        type="textarea"
                        label={'Technical Skills Explanation'}
                        // value={question}
                        onChange={(e) => setTSExplanation(e.target.value)}
                    />
                </Col>
                <Col md="12" lg="6" className='mt-2'>
                    <div className='label'>Communication Skills Explanation</div>
                    <Input
                        style={{ fontSize: "12px", minHeight: "75px", width: "400px" }}
                        control="input"
                        type="textarea"
                        label={'Communication Skills Explanation'}
                        // value={question}
                        onChange={(e) => setCSExplanation(e.target.value)}
                    />
                </Col>
                <Col md="12" lg="6" className='mt-2'>
                    <div className='label'>Problem Solving Explanation</div>
                    <Input
                        style={{ fontSize: "12px", minHeight: "75px", width: "400px" }}
                        control="input"
                        type="textarea"
                        label={'Problem Solving Explanation'}
                        // value={question}
                        onChange={(e) => setPSExplanation(e.target.value)}
                    />
                </Col>
                <Col md="12" lg="6" className='mt-2'>
                    <div className='label'>Confidence Explanation</div>
                    <Input
                        style={{ fontSize: "12px", minHeight: "75px", width: "400px" }}
                        control="input"
                        type="textarea"
                        label={'Confidence Explanation'}
                        // value={question}
                        onChange={(e) => setConfidenceExplanation(e.target.value)}
                    />
                </Col>
                <Col md="12" lg="6" className='mt-2'>
                    <div className='label'>Technical Proficiency Explanation</div>
                    <Input
                        style={{ fontSize: "12px", minHeight: "75px", width: "400px" }}
                        control="input"
                        type="textarea"
                        label={'Technical Proficiency Explanation'}
                        // value={question}
                        onChange={(e) => setTFExplanation(e.target.value)}
                    />
                </Col>
            </Row>


        </div>
    )
}

export default Explanation