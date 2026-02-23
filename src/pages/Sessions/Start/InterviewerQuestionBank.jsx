import parse from "html-react-parser";
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Col, Row } from 'reactstrap';
import { NoFeedback } from '../../../assets';
import back from "../../../assets/images/survey/left-arrow-blue.png";
import forward from "../../../assets/images/survey/right-arrow-blue.png";
import { getQuestionBankAPI, getSingleQuestionBankAPI } from '../../../services/slices/questionBankSlice';

const InterviewerQuestionBank = () => {

    const [id, setID] = useState();
    const dispatch = useDispatch();
    const [htmlString, sethtmlString] = useState('');

    const { loading, getQuestionBankData, singleQuestionBankData } = useSelector((store) => store.questionBank);

    useEffect(() => {
        dispatch(getQuestionBankAPI());
    }, [])

    useEffect(() => {
        if (id) {
            dispatch(getSingleQuestionBankAPI({ id }))
        }
    }, [id])

    useEffect(() => {
        if (singleQuestionBankData) {
            sethtmlString(wrapImageWithDiv(singleQuestionBankData?.question_set));
        }
    }, [singleQuestionBankData])

    const backToList = () => {
        setID(null);
    }

    function wrapImageWithDiv(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const images = doc.querySelectorAll('img');

        images.forEach(img => {
            const wrapperDiv = document.createElement('div');
            wrapperDiv.style.textAlign = 'center';
            wrapperDiv.style.display = 'flex';
            wrapperDiv.style.justifyContent = 'center';
            wrapperDiv.style.textAlign = 'center';
            img.parentNode.replaceChild(wrapperDiv, img);
            wrapperDiv.appendChild(img);
            // Remove invalid text-align from img
            img.style.textAlign = '';
        });

        return doc.body.innerHTML;
    }

    return (
        <div>
            <div className="my-3">
                {id ? <div className="d-flex"><img src={back} className='cursor-pointer' height={18} onClick={() => backToList()} /><h4 className="header-5 w-100 text-center" id='question_bank_header'>{singleQuestionBankData.name}</h4></div> || '' : ''}

            </div>
            {id ? <>
                {htmlString &&
                    parse(htmlString)
                }
            </> : <>
                <div className="list-div">
                    {
                        (getQuestionBankData || [])?.map((d, i) => {
                            return (
                                <div key={i} className="mb-4">
                                    <div className="p-3 shadow shadow-sm rounded rounded-3 border border-1">
                                        <Row>
                                            <Col md="12" className="ps-3 d-flex justify-content-between">
                                                <h5 className="list-title" id={`question_bank_name_${i}`}>
                                                    {d?.name}
                                                </h5>
                                                <img src={forward} className='cursor-pointer' onClick={() => setID(d?.id)} height={18} />
                                            </Col>
                                        </Row>
                                    </div >
                                </div>
                            );
                        })
                    }
                </div>

                {getQuestionBankData?.length === 0 && <div style={{ marginTop: "50px" }} className="d-flex flex-column justify-content-center align-items-center">
                    <img alt="" src={NoFeedback} height={120} />
                    <h6 className="my-4 no-feedback-text">Question bank not found!</h6>

                </div>}
            </>}
        </div>
    )
}

export default InterviewerQuestionBank