import React from 'react'
import { Col, Row } from "react-bootstrap";
import { Input, Select } from '../../../components';
import SalaryExpectations from './SalaryExpectations';
import ADDJobSkills from './ADDJobSkills';
import ChooseDomain from './ChooseDomain';

const CreateJobMain = (props) => {
    const { values, handleChange, formik, setName } = props;

    return (
        <div style={{ marginBottom: "0rem" }} className='rounded rounded-3 border border-2 p-4'>
            <div className='pb-4'>
                <div className='header-2 border-bottom border-bottom-4'>
                    Job Setup
                </div>
            </div>
            <Row>
                <Col sm='12' md='6'>
                    <Input
                        type="text"
                        name="job_title"
                        label="Job Title*"
                        value={values.job_title}
                        onChange={handleChange}
                        {...props}
                    />
                </Col>
                <Col sm='12' md='6'>
                    <Input
                        type="text"
                        name="company"
                        label="Company*"
                        value={values.company}
                        onChange={handleChange}
                        {...props}
                    />
                </Col>
                <Col sm='12' md='6'>
                    <Input
                        type="text"
                        name="min_experience"
                        label="Min Experience*"
                        value={values.min_experience}
                        onChange={handleChange}
                        {...props}
                    />
                </Col>
                <Col sm='12' md='6'>
                    <Input
                        type="text"
                        name="max_experience"
                        label="Max Experience*"
                        value={values.max_experience}
                        onChange={handleChange}
                        {...props}
                    />
                </Col>
                <Col sm='12' md='6'>
                    <Input
                        type="text"
                        name="min_relevant_experience"
                        label="Min Relevant Experience*"
                        value={values.min_relevant_experience}
                        onChange={handleChange}
                        {...props}
                    />
                </Col>
                <Col sm='12' md='6'>
                    <Input
                        type="text"
                        name="max_relevant_experience"
                        label="Max Relevant Experience*"
                        value={values.max_relevant_experience}
                        onChange={handleChange}
                        {...props}
                    />
                </Col>
            </Row>

            <SalaryExpectations  {...props} />

            <ADDJobSkills {...props} />
            <div className='mt-5'>
                <ChooseDomain {...props} />

            </div>

            {/* <ProfilePicture {...props} />

            <div className="mt-5">
                <Email {...props} />

            </div>

            <div className="">
                <Address {...props} />

            </div> */}
        </div>
    )
}

export default CreateJobMain