import { FieldArray, Form, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import Accordion from "react-bootstrap/Accordion";
import * as Icon from "react-feather";
import * as Yup from 'yup';
import { ButtonComponent } from '../../../components';
import { faBriefcase, faGraduationCap, faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import RoleCourse from './Steps/RoleCourse';
import UniversityCollege from './Steps/UniversityCollege';
import PercentageGpa from './Steps/PercentageGpa';
import Grade from './Steps/Grade';
import { useParams } from 'react-router-dom';
const { v4: uuidv4 } = require("uuid");

const validationSchema = Yup.object().shape({
    education: Yup.array().of(
        Yup.object().shape({
            major: Yup.string().required("Required"),
            course: Yup.string().required("Required"),
            degree: Yup.string().required("Required"),
            country: Yup.string().required("Required"),
            university: Yup.string().required("Required"),
            college: Yup.string().required("Required"),
            completion_year: Yup.string().required("Required"),
        })
    )
});


const EducationAdd = ({ dataValues, onClickSubmitButton }) => {
    let { id: idparams } = useParams();
    const [activeIndex, setActiveIndex] = useState(0);
    const [educationValue, setEducationValue] = useState(null);

    useEffect(() => {
        if (idparams) {
            dataValues?.map((item, index) => {
                if (item?.education_id === idparams) {
                    setActiveIndex(0);
                    setEducationValue([item]);
                }
            })
        } else {
            setEducationValue(dataValues);
        }
    }, [dataValues, idparams])


    return (
        <div className="new-education-input">
            {educationValue && <Formik
                initialValues={{
                    education: educationValue
                }}
                validationSchema={validationSchema}
                validateOnMount
                enableReinitialize
                onSubmit={(values, actions) => {
                    console.log('Form Values:', values);
                    onClickSubmitButton({ value: values?.education, id: idparams || "" })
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
                            <FieldArray name="education">
                                {({ insert, remove, push, move, swap, at, length }) => (
                                    <div>
                                        <div className='header-2'>Education Details:</div>
                                        <hr className="my-3" />
                                        <Accordion>
                                            {values.education.map((friend, index) => (
                                                <div className='d-flex gap-4 mt-2 w-100'>
                                                    <Accordion.Item eventKey={`${index}`} key={index}>
                                                        <Accordion.Header>
                                                            <div className='d-flex gap-2'>
                                                                <FontAwesomeIcon icon={faGraduationCap} size="22" className="mr-3" color="#666666" />
                                                                <p className="my-auto text-2b">{values?.education?.[index]?.degree || ("Education" + (index + 1))}</p>
                                                            </div>
                                                        </Accordion.Header>
                                                        <Accordion.Body>
                                                            <div key={index} className="friend-item py-3 px-2">
                                                                <RoleCourse {...props} index={index} />
                                                                <UniversityCollege {...props} index={index} />
                                                                <PercentageGpa {...props} index={index} />
                                                                <Grade {...props} index={index} />
                                                            </div>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                    {!idparams && <FontAwesomeIcon icon={faTrash} size="lg" color="#666666" className="mt-3 cursor-pointer" onClick={() => remove(index)} />}
                                                    {/* {values.education?.length > 1 ? <>
                                                    </> : <>
                                                        {index > 0 ? <FontAwesomeIcon icon={faTrash} size="lg" color="#666666" className="mt-3 cursor-pointer" onClick={() => remove(index)} /> : <FontAwesomeIcon icon={faTrash} size="lg" color="#00000000" className="mt-3 cursor-pointer" />}
                                                    </>} */}
                                                </div>

                                            ))}
                                        </Accordion>

                                        <div className="mb-5 d-flex justify-content-between send-request-btn mt-3" style={{ marginRight: idparams ? "0px" : "36px" }}>
                                            {idparams ? <>
                                                <div></div>
                                            </> : <ButtonComponent
                                                style={{ width: "250px" }}
                                                onClick={() => push({
                                                    education_id: uuidv4(),
                                                    major: "",
                                                    course: "",
                                                    degree: "",
                                                    otherDegree: "",
                                                    otherCourse: "",
                                                    university: "",
                                                    college: "",
                                                    completionYear: "",
                                                    resultType: "",
                                                    percentage: 0,
                                                    cgpa: 0,
                                                    grade: "",
                                                    otherUniversity: "",
                                                    otherCollege: "",
                                                    country: "",
                                                })}
                                                id={`education_more_add_btn`}
                                                className={`rounded-1 enable`}
                                                name={"ADD ONTHER EDUCATION"}
                                                iconBack={<Icon.Plus className="ficon me-2" size={16} />}
                                            />}
                                            <ButtonComponent
                                                style={{ width: "250px" }}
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

export default EducationAdd