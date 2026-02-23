import React from 'react';
import { PLUS_SIGN, PLUS_SIGN_ACTIVE } from '../../../assets';
import { firstCap } from '../../../utils/utils';
import trainingsActive from "../../../assets/images/survey/trainings-active.png";
import assignment from "../../../assets/images/survey/assignments-active.png";
import projects from "../../../assets/images/survey/projects-active.png";
import interview from "../../../assets/images/survey/interview-active.png";
import tests from "../../../assets/images/survey/tests-active.png";


const VerticalPlan = ({ setActiveIndex, activeIndex, setUpdatedActivity, updatedActivity }) => {


    return (
        <div className='overflow-y-auto'>
            {/* <div className='overflow-y-auto' style={{ height: `${window.innerHeight - 380}px` }}> */}
            <div onClick={() => setActiveIndex(0)} style={{ border: "1px dashed #667eea", backgroundColor: "#667eea0d" }} className='rounded rounded-1 w-100 p-3 cursor-pointer d-flex flex-column justify-content-center align-items-center'>
                <img src={activeIndex === 0 ? PLUS_SIGN_ACTIVE : PLUS_SIGN} height={24} width={24} />
                <div className={`mt-2  ${activeIndex === 0 ? "text-primary" : "text-secondary"}`}>
                    Add Step
                </div>
            </div>
            <div className='d-flex justify-content-center align-items-center'>
                <div style={{ height: "40px", borderLeft: "4px dashed #b1b1b1" }}>
                </div>
            </div>
            {updatedActivity?.map((item, index) => <>
                <div className='d-flex flex-column'>
                    <div className='rounded rounded-1 w-100 px-2 py-3 cursor-pointer d-flex flex-column justify-content-start align-items-start' style={{ border: "1px solid #667eea", backgroundColor: "#667eea0d" }}>
                        <div className='d-flex gap-2 align-items-start h-100 ms-2'>
                            <img src={item?.type === 'tests' ? tests : item?.type === 'projects' ? projects : item?.type === 'assignments' ? assignment : item?.type === 'interviews' ? interview : trainingsActive} height={24} className='my-auto' />
                            <div className=''>
                                <div className='header-5 text-start'>{item?.name}</div>
                                <div className='sub-header text-start'>{firstCap(item?.type)}</div>
                            </div>
                        </div>
                    </div>
                    <div className='d-flex justify-content-center align-items-center'>
                        <div style={{ height: "40px", borderLeft: "4px dashed #b1b1b1" }}>
                        </div>
                    </div>
                    <div onClick={() => setActiveIndex(index + 1)} style={{ border: "1px dashed #667eea", backgroundColor: "#667eea0d" }} className='rounded rounded-1 w-100 p-3 cursor-pointer d-flex flex-column justify-content-center align-items-center'>
                        <img src={activeIndex === (index + 1) ? PLUS_SIGN_ACTIVE : PLUS_SIGN} height={24} width={24} />
                        <div className={`mt-2  ${activeIndex === (index + 1) ? "text-primary" : "text-secondary"}`}>
                            Add Next Step
                        </div>
                    </div>
                    <div className='d-flex justify-content-center align-items-center'>
                        <div style={{ height: "40px", borderLeft: "4px dashed #b1b1b1" }}>
                        </div>
                    </div>
                </div>
            </>)}
        </div>
    )
}

export default VerticalPlan