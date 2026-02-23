import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RESUME_CHECK, RESUME_TEMPLATE1, RESUME_TEMPLATE2, RESUME_TEMPLATE21, RESUME_TEMPLATE22, RESUME_TEMPLATE23, RESUME_TEMPLATE24, RESUME_TEMPLATE25, RESUME_TEMPLATE3, RESUME_TEMPLATE4, RESUME_TEMPLATE5, RESUME_UNCHECK } from '../../../assets';
import nextArrow from "../../../assets/images/survey/next-arrow.png";
import prevArrow from "../../../assets/images/survey/previous-arrow.png";
import { ButtonComponent } from '../../../components';
import { Modal, ModalBody } from 'reactstrap';
import { useDispatch } from 'react-redux';
import { setJobDescriptionData } from '../../../services/slices/resumeBuilderSlice';
import TargetingJobModal from '../../ResumeInterview/Modal/TargetingJobModal';

const ResumeTemplateList = () => {

    const trainingRef = useRef();
    const training2Ref = useRef();
    const dispatch = useDispatch();
    const [selected, setSelected] = useState(null);
    const [modalJOB, setModalJOB] = useState(false);
    const navigate = useNavigate();
    const submitJOB = (text) => {
        setModalJOB(false);
        dispatch(setJobDescriptionData(text || "")).then(() => {
            navigate(`/resume_builder/temp_list/${selected}`)
        })
    }
    return (
        <div>
            {modalJOB && <TargetingJobModal modal={modalJOB} submitJOB={submitJOB} text="Are you targeting with a specific job description?" />}

            <div className='d-flex justify-content-center align-items-center'>
                <h4>Select Template</h4>
            </div>
            <div className="mx-3 d-flex justify-content-end gap-3">
                <div className="dashboard-test-slider-image-container ">
                    <img
                        src={prevArrow}
                        alt=""
                        className="dashboard-test-slider-nav-image"
                        onClick={() => (trainingRef.current.scrollLeft += -200)}
                    />
                </div>
                <div className="dashboard-test-slider-image-container">
                    <img
                        src={nextArrow}
                        alt=""
                        className="dashboard-test-slider-nav-image"
                        onClick={() => (trainingRef.current.scrollLeft += 200)}
                    />
                </div>
            </div>

            <div
                className="attempted-test-cards-main-container attempted-test-dashboard-test-slider-container"
                ref={trainingRef}
            >
                <div className="recommended-trainings-trainings-card-container dashboard-recommended-trainings-trainings-card-container">
                    {([RESUME_TEMPLATE1, RESUME_TEMPLATE2, RESUME_TEMPLATE3, RESUME_TEMPLATE4, RESUME_TEMPLATE5] || [])?.map((data, index) => {
                        return (
                            <div className="p-1 mt-2 mb-4 mx-3 position-relative cursor-pointer" onClick={() => setSelected(index + 1)}>
                                <div className='position-absolute p-1' >
                                    <img src={(index + 1) === selected ? RESUME_CHECK : RESUME_UNCHECK} height={16} />
                                </div>
                                <div className="rounded rounded-3 shadow shadow-md p-2 people-card">
                                    <div className="d-flex flex-column">
                                        <img src={data} height={450} />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="mx-3 d-flex justify-content-end gap-3">
                <div className="dashboard-test-slider-image-container ">
                    <img
                        src={prevArrow}
                        alt=""
                        className="dashboard-test-slider-nav-image"
                        onClick={() => (training2Ref.current.scrollLeft += -200)}
                    />
                </div>
                <div className="dashboard-test-slider-image-container">
                    <img
                        src={nextArrow}
                        alt=""
                        className="dashboard-test-slider-nav-image"
                        onClick={() => (training2Ref.current.scrollLeft += 200)}
                    />
                </div>
            </div>

            <div
                className="attempted-test-cards-main-container attempted-test-dashboard-test-slider-container"
                ref={training2Ref}
            >
                <div className="recommended-trainings-trainings-card-container dashboard-recommended-trainings-trainings-card-container">
                    {([RESUME_TEMPLATE21, RESUME_TEMPLATE22, RESUME_TEMPLATE23, RESUME_TEMPLATE24, RESUME_TEMPLATE25] || [])?.map((data, index) => {
                        return (
                            <div className="p-1 mt-2 mb-4 mx-3 position-relative cursor-pointer" onClick={() => setSelected("2" + String(index + 1))}>
                                <div className='position-absolute p-1' >
                                    <img src={("2" + String(index + 1)) === selected ? RESUME_CHECK : RESUME_UNCHECK} height={16} />
                                </div>
                                <div className="rounded rounded-3 shadow shadow-md p-2 people-card">
                                    <div className="d-flex flex-column">
                                        <img src={data} height={450} />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className='d-flex justify-content-end align-items-end my-2 me-2 fixed-bottom'>
                <ButtonComponent disabled={selected === null} name="NEXT" onClick={() => setModalJOB(true)} />
            </div>

        </div>
    )
}

export default ResumeTemplateList