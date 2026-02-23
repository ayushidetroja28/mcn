import React, { useState } from 'react';
import { Modal, ModalBody } from 'reactstrap';
import ButtonComponent from '../../../components/Button/Button';
import { useDispatch } from 'react-redux';
import { getJDFromURLAPI } from '../../../services/slices/authSlice';
import { useSelector } from 'react-redux';
import { Loader } from '../../../components';
import * as Icon from "react-feather";
import '../index.scss';

const TargetingJobModal = ({ modal, submitJOB, text }) => {
    const [path, setPath] = useState('');
    const dispatch = useDispatch();
    const [job_description, setJobDescription] = useState('');
    const [job_description_url, setJobDescriptionURL] = useState('');

    const { loading } = useSelector((state) => state.auth)
    const clickOnSubmit = () => {
        if (path === "no") {
            submitJOB("");
        } else {
            if (job_description) {
                submitJOB(job_description);
            } else {
                dispatch(getJDFromURLAPI(job_description_url)).then((res) => {
                    if (res?.data?.statusCode === 200) {
                        let mainRes = JSON.parse(res?.data?.body);
                        submitJOB(mainRes?.text);
                    }
                })
            }
        }
    }

    return (
        <Modal
            isOpen={modal}
            backdrop={true}
            className="modal-dialog-centered modal-md thank-you-modal target-modal"
            style={{ maxWidth: "500px" }}
        >
            <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback">
                {loading && <Loader />}
                <div className='d-flex justify-content-center'>
                    <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
                        Confirmation
                    </p>
                </div>
                <div className="text-start modal-description">
                    <span className='header-2'>{text}</span>
                </div>

                <div className='my-3 d-flex justify-content-around'>
                    <label className={`px-5 ${path === 'yes' && "select-lebel"}}`}>
                        <input type="radio" name="path" value="yes" onChange={(e) => setPath(e.target.value)} />

                        YES
                    </label>
                    <label className={`px-5 ${path === 'no' && "select-lebel"}}`}>
                        <input type="radio" name="path" value="no" onChange={(e) => setPath(e.target.value)} />

                        NO
                    </label>

                </div>

                <div className=''>
                    {path === 'yes' && <>
                        <div className='d-flex justify-content-start mb-1'>
                            <span className='text-2'>{"Job Posting URL"}</span>
                        </div>
                        <div className="long-answer-text-area-container w-100">
                            <input
                                style={{ padding: "10px" }}
                                placeholder='https://example.com/job-posting-url'
                                id='input_jd_url'
                                value={job_description_url}
                                className="long-answer-template-textarea text-3"
                                cols="30"
                                rows="3"
                                onChange={(e) => {
                                    setJobDescriptionURL(e.target.value);
                                    setJobDescription("")
                                }}
                            ></input>
                        </div>
                        <div className='my-1'>OR</div>
                        <div className='d-flex justify-content-start mb-1'>
                            <span className='text-2'>{"Paste job description"}</span>
                        </div>
                        <div className="long-answer-text-area-container w-100">
                            <textarea
                                style={{ padding: "10px" }}
                                placeholder='Paste the job description here...'
                                id='long_answer_textarea'
                                value={job_description}
                                className="long-answer-template-textarea text-3"
                                cols="30"
                                rows="3"
                                onChange={(e) => {
                                    setJobDescription(e.target.value);
                                    setJobDescriptionURL("")
                                }}
                            ></textarea>
                        </div>

                        {/* <div className="d-flex gap-1 bg-primary bg-opacity-25 p-1 rounded rounded-1 mt-1">
                            <div className="mb-auto cursor-pointer">
                                <Icon.Info color='#1f6bd9' className="ficon" size={16} />
                            </div>
                            <div>
                                <div style={{ fontSize: "12px" }} className="step-sub-header text-primary" id="profile_step_subheader">Our AI will analyze the job description to optimize your resume for ATS system and include relevent keywords to increase your match score.</div>
                            </div>
                        </div> */}

                    </>}
                </div>
                <div className='d-flex justify-content-center align-items-center mt-3'>
                    <ButtonComponent
                        disabled={path === 'no' ? false : path === 'yes' ? ((job_description || job_description_url) ? false : true) : true}
                        className="auth-submit-btn"
                        name="Submit"
                        size="lg"
                        onClick={() => clickOnSubmit()}
                    />
                </div>

            </ModalBody >
        </Modal >
    )
}

export default TargetingJobModal