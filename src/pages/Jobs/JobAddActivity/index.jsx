import { useEffect, useState } from "react";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import "./index.scss";
import { Card, Col, Input, Row } from "reactstrap";
import { Loader } from "../../../components";
import AddActivityModal from "../../../components/Modal/AddActivityModal";
import AllJobActivity from "./AllJobActivity";
import VerticalPlan from "./VerticalPlan";

export default function JobAddActivity(props) {
    const { values, handleChange, formik, setName, setFieldValue } = props;

    const [activeIndex, setActiveIndex] = useState(null);
    const [activePayload, setActivePayload] = useState(null);
    const [modalADD, setModalADD] = useState(false);

    const [activity, setActivity] = useState(values?.job_activity || []);

    useEffect(() => {
        if (values?.job_activity?.length > 0) {
            setActivity(values?.job_activity);
        }
    }, [values?.job_activity])

    const onClickADD = () => {
        if (activeIndex !== null && activePayload) {
            setModalADD(false);
            let a = [...activity];
            a.splice(activeIndex, 0, activePayload);
            setActivity(a);
            setActivePayload(null);
            setActiveIndex(null);
            setFieldValue("job_activity", a);
        }

    }
    const [requestLoader, setLoader] = useState(false);
    const [path, setPath] = useState(false);



    useEffect(() => {
        if (values?.job_activity?.length > 0) {
            setPath(true);
        }
    }, [values?.job_activity]);



    return (
        <div className="job-about-company-container">

            {requestLoader && <Loader />}

            {modalADD && <AddActivityModal modal={modalADD} setModal={setModalADD} onClickADD={onClickADD} />}
            <div style={{ marginBottom: "0rem" }} className='rounded rounded-3 border border-2 p-4 mt-3'>
                <div className='pb-4'>
                    <div className='header-2 '>
                        Job Position Activity Workflow
                    </div>
                    <div className="text-3 text-secondary mb-1">
                        Design a step-by-step evaluation process for candidates applying to this position
                    </div>
                    <div className="border-bottom border-bottom-4">

                    </div>
                </div>

                <div className="d-flex gap-2">
                    <Input
                        type="checkbox"
                        name="activity"
                        label="ADD Job Activity?*"
                        value={path}
                        onChange={(e) => setPath(e.target.checked)}
                    />
                    <div>ADD Job Activity?</div>
                </div>
                {path === true && <div>
                    <Row className='match-height'>
                        <Col md="12" lg="7" className='mt-2'>
                            <Card className='w-100 p-3 job-card'>
                                <h4 className='header-4 mb-0 pb-0'>Candidate Evaluation Steps</h4>
                                <hr className='mt-2 mb-3' />
                                <div style={{ height: "730px", overflowY: "scroll" }}>

                                    <VerticalPlan setActiveIndex={setActiveIndex} activeIndex={activeIndex} activePayload={activePayload} setUpdatedActivity={setActivity} updatedActivity={activity} />
                                </div>
                                <div className="continue-card mt-3">
                                    <div className='h-100 d-flex justify-content-between flex-column'>
                                        <div>
                                            <div className={`activity-tag tag-${"training"}`}></div>
                                            <div className="header-5">Pro Tip</div>
                                            <div className="title-6 text-secondary">Create a logical flow that evaluates candidates progressively. Start with basic skills tests, then move to practical assignments or projects.</div>
                                        </div>

                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col md="12" lg="5" className='mt-2'>
                            <Card className='w-100 p-2'>
                                <AllJobActivity activeIndex={activeIndex} setActivePayload={setActivePayload} setModal={setModalADD} />
                            </Card>
                        </Col>
                    </Row>
                </div>}
            </div>
            {/* <div className="job-description-container">
                <div className="create-job-description-container">
                    <div className="job-description-wrapper">

                        <div className="text-start modal-description d-flex justify-content-start">
                            <span className='header-2'>{path === 'yes' ? 'Plaease add activity for user' : 'Are you want to add more activity for user?'}</span>
                        </div>
                        {path === 'yes' ? <>
                        </> : <>

                            <div className='my-3 d-flex justify-content-around w-25'>
                                <label className={`px-5 ${path === 'yes' && "select-lebel"}}`}>
                                    <input type="radio" name="path" value="yes" onChange={(e) => setPath('yes')} />
                                    YES
                                </label>
                                <label className={`px-5 ${path === 'no' && "select-lebel"}}`}>
                                    <input type="radio" name="path" value="no" onChange={(e) => setPath('no')} />
                                    NO
                                </label>

                            </div>
                        </>}
                    </div>

                </div>
            </div> */}
        </div>
    );
}
