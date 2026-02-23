import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { Form, Formik } from 'formik';
import * as Icon from "react-feather";
import * as Yup from "yup";
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ButtonComponent, Loader } from '../../../components';
import Name from './Name';
import { getSingleQuestionBankAPI, postQuestionBankAPI, putQuestionBankAPI } from '../../../services/slices/questionBankSlice';
import { toast } from 'react-toastify';

const QuestionBankADD = () => {

    let { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [initValue, setInitValue] = useState({
        name: "",
        description: "",
    });
    const [text, setText] = useState('');

    useEffect(() => {
        if (id) {
            dispatch(getSingleQuestionBankAPI({ id }))
        }
    }, [id])

    const { loading, singleQuestionBankData } = useSelector((store) => store.questionBank);

    useEffect(() => {
        if (singleQuestionBankData) {
            setText(singleQuestionBankData?.question_set);
            setInitValue({
                name: singleQuestionBankData?.name,
                description: singleQuestionBankData?.description,
                question_set: singleQuestionBankData?.question_set,
            })
        }
    }, [singleQuestionBankData])

    function handleSubmit(values, actions) {
        if (text) {
            let payload = {
                "name": values?.name,
                "description": values?.description,
                "question_set": text
            }
            if (id) {
                payload.id = id;
                dispatch(putQuestionBankAPI(payload)).then((res) => {
                    res?.status === 200 && navigate("/pro/interview/question-bank")
                })
            } else {
                dispatch(postQuestionBankAPI(payload)).then((res) => {
                    res?.status === 200 && navigate("/pro/interview/question-bank")
                })
            }
        } else {
            toast.error('First add question bank!')
        }
        actions.setSubmitting(false);

    }

    return (
        <div>
            {loading && <Loader />}
            <div className='pt-4 px-4 profile-add-div' style={{ marginBottom: "5rem" }}>
                <div className='step-text' id='step_count'>STEP 1/1</div>
                <div className='step-header' id='step_header'>{'Question Bank Name & Content'}</div>
                <div className='py-2'>
                    <div className="">
                        <Formik
                            initialValues={initValue}
                            validationSchema={Yup.object().shape({
                                name: Yup.string().required("Required"),
                                description: Yup.string().required("Required"),
                            })}
                            validateOnMount
                            enableReinitialize
                            onSubmit={handleSubmit}
                        >
                            {(formik) => {
                                const { handleChange, values, errors, touched, isSubmitting, setFieldValue, dirty } =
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
                                    setFieldValue, formik, setText
                                };

                                return (
                                    <Form>
                                        <div className='py-4'>
                                            <Name {...props} />
                                        </div>

                                        <div className="question-bank-bottom">
                                            <div className="fixed-bottom">
                                                <div className="p-3">
                                                    <hr className="w-100 my-4" />
                                                    <div className="d-flex justify-content-between send-request-btn">
                                                        <div className="">

                                                            <ButtonComponent
                                                                disabled={isSubmitting}
                                                                type="submit"
                                                                className={`rounded-1 px-3 py-2 enable ms-4`}
                                                                id={`btn_${"SAVE DATA"}`}
                                                                name={"SAVE DATA"}
                                                                iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
                                                            />

                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Form>
                                );
                            }}
                        </Formik>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default QuestionBankADD