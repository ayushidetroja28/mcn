import { faBriefcase, faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { FieldArray, Form, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import Accordion from "react-bootstrap/Accordion";
import * as Icon from "react-feather";
import { useLocation, useParams } from 'react-router-dom';
import { ButtonComponent, Input } from '../../../components';
import { experienceValidation } from '../../../validations/Validations';
import ProjectDetails from './Steps/ProjectDetails';
import WorkDuration from './Steps/WorkDuration';
const { v4: uuidv4 } = require("uuid");

const ExperienceAdd = ({ dataValues, onClickSubmitButton }) => {
    let { id: idparams } = useParams();
    const [activeIndex, setActiveIndex] = useState(0);
    const [experienceValue, setExperienceValue] = useState(null);
    const location = useLocation();
    useEffect(() => {
        if (idparams) {
            dataValues?.map((item, index) => {
                if (item?.exp_id === idparams) {
                    setActiveIndex(0);
                    setExperienceValue([item]);
                }
            })
        } else {
            setExperienceValue(dataValues);
        }
    }, [dataValues, idparams])

    return (
        <div className="new-experience-input">
            {experienceValue && <Formik
                initialValues={{
                    experience: experienceValue
                }}
                validationSchema={experienceValidation}
                validateOnMount
                enableReinitialize
                onSubmit={(values, actions) => {
                    console.log('Form Values:', values);
                    onClickSubmitButton({ value: values?.experience, id: idparams || "" })
                    actions.setSubmitting(false);
                }}
            >
                {(formik) => {
                    const { handleChange, values, errors, touched, isSubmitting, setFieldValue } =
                        formik;

                    const isError = (name) => {
                        return errors[name] && touched[name]
                            ? "error-border"
                            : "valid-border";
                    };

                    const props = {
                        values,
                        errors,
                        touched,
                        handleChange,
                        isError,
                        setFieldValue,
                        addressValidation: false,
                    };

                    return (
                        <Form>
                            <FieldArray name="experience">
                                {({ insert, remove, push, move, swap, at, length }) => (
                                    <div>
                                        <div className='header-2'>Experience Details:</div>
                                        <hr className="my-3" />
                                        <Accordion>
                                            {values?.experience?.map((friend, index) => (
                                                <div className='d-flex gap-4 mt-2'>
                                                    <Accordion.Item eventKey={`${index}`} key={index}>
                                                        <Accordion.Header>
                                                            <div className='d-flex gap-2'>
                                                                <FontAwesomeIcon icon={faBriefcase} size="22" className="mr-3" color="#666666" />
                                                                <p className="my-auto text-2b">{(values?.experience?.[index]?.company_name && values?.experience?.[index]?.designation) && (values?.experience?.[index]?.company_name + " - " + values?.experience?.[index]?.designation) || ("Experience" + (index + 1))}</p>
                                                            </div>
                                                        </Accordion.Header>
                                                        <Accordion.Body>
                                                            <div key={index} className="friend-item py-3 px-2">
                                                                <div className='d-flex flex-column justify-content-center align-items-center'>
                                                                    <Input
                                                                        control="input"
                                                                        type="text"
                                                                        name={`experience[${index}].company_name`}
                                                                        label="Company Name*"
                                                                        value={values?.experience?.[index]?.company_name}
                                                                        onChange={handleChange}
                                                                        {...props}
                                                                    />
                                                                    <Input
                                                                        control="input"
                                                                        type="text"
                                                                        name={`experience[${index}].designation`}
                                                                        label="Job Title*"
                                                                        value={values?.experience?.[index]?.designation}
                                                                        onChange={handleChange}
                                                                        {...props}
                                                                    />
                                                                    <Input
                                                                        control="input"
                                                                        type="text"
                                                                        name={`experience[${index}].city`}
                                                                        label="Location*"
                                                                        value={values?.experience?.[index]?.city}
                                                                        onChange={handleChange}
                                                                        {...props}
                                                                    />
                                                                </div>

                                                                <WorkDuration {...props} index={index} />
                                                                <ProjectDetails {...props} index={index} />
                                                            </div>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                    {!idparams && <FontAwesomeIcon icon={faTrash} size="lg" color="#666666" className="mt-3 cursor-pointer" onClick={() => remove(index)} />}
                                                </div>

                                            ))}
                                        </Accordion>

                                        <div className="mb-5 d-flex justify-content-between send-request-btn mt-3" style={{ marginRight: idparams ? "0px" : "36px" }}>
                                            {idparams ? <>
                                                <div></div>
                                            </> : <ButtonComponent
                                                style={{ width: "252px" }}
                                                onClick={() => push({
                                                    exp_id: uuidv4(),
                                                    company_name: "",
                                                    designation: "",
                                                    city: "",
                                                    start_date: "",
                                                    end_date: "",
                                                    is_current_company: false,
                                                    domain: "",
                                                    project_description: "",
                                                    responsibilities: "",
                                                    skills: "",
                                                    awards: "",
                                                })}
                                                id={`experience_more_add_btn`}
                                                className={`rounded-1 enable`}
                                                name={"ADD ONTHER EXPERIENCE"}
                                                iconBack={<Icon.Plus className="ficon me-2" size={16} />}
                                            />}
                                            <ButtonComponent
                                                style={{ width: "252px" }}
                                                type="submit"
                                                id={`experience_ask_SAVE_DATA_btn`}
                                                // disabled={Object.keys(errors).length > 0}
                                                disabled={isSubmitting}
                                                className={`rounded-1 enable`}
                                                name={"SAVE & CONTINUE"}
                                            />

                                        </div>
                                    </div>
                                )}
                            </FieldArray>


                        </Form>
                    )
                }}
            </Formik>}
        </div>
    )
}

export default ExperienceAdd