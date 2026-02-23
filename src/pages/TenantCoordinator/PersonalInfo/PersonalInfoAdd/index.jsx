import { Form, Formik } from 'formik'
import React, { useState } from 'react'
import * as Icon from "react-feather"
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { ButtonComponent } from '../../../../components'
import { navPaths } from '../../../../constants/paths'
import { getTenantCoProfileAPI, postTenantCoProfileAPI } from '../../../../services/slices/tenantSlice'
import { tenantCoProfileValidation } from '../../../../validations/Validations'
import Name from './Steps/Name'
import './index.scss'


const PersonalInfo = ({ values }) => {
    const [step, setStep] = useState(0);
    const [name, setName] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const stepArray = [{ "header": "Personal Info", "sub_header": "Filling your personal details will make your profile more discoverable." }]
    const currentValidationSchema = tenantCoProfileValidation[step];
    const isLastStep = step === stepArray.length - 1;


    async function submitForm(values, actions) {
        let url = "";
        const payload = {
            title: values.title,
            first_name: values.first_name,
            last_name: values.last_name,
            sex: values.gender,
            email: values.email,
            mobile: values.mobile,
            role: values.role || "BDA",
            tenant_id: values.tenant_id || "MCNXT",
        };

        dispatch(postTenantCoProfileAPI(payload)).then((res) => {
            if (res?.status === 200) {
                dispatch(getTenantCoProfileAPI())
                navigate(navPaths.PROFESSIONAL_PERSONAL_INFO_MAIN);
            }
        })
        actions.setSubmitting(false);

    }

    function handleSubmit(values, actions) {
        if (isLastStep) {
            submitForm(values, actions);
            return false;
        } else {
            setStep(step + 1);
            actions.setTouched({});
            actions.setSubmitting(false);
        }
    }

    function handleBack() {
        setStep(step - 1);
    }

    const renderStepContent = (step, props) => {
        switch (step) {
            case 0:
                return <Name {...props} />;
        }
    };


    return (
        <>
            <div className='pt-4 px-4 profile-add-div'>
                <div className='step-text'>STEP {step + 1}/1</div>
                <div className='step-header'>{stepArray[step].header}</div>
                <div className='step-sub-header mt-1'>{stepArray[step].sub_header}</div>
                <div className='py-5'>
                    <Formik
                        initialValues={values}
                        validationSchema={currentValidationSchema}
                        validateOnMount
                        enableReinitialize
                        onSubmit={handleSubmit}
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
                                formik, setName
                            };
                            console.log("----errors-----", errors);

                            return (
                                <Form>
                                    {renderStepContent(step, props)}

                                    <div className="profile-bottom">
                                        <div className="fixed-bottom">
                                            <div className="py-3 px-5">
                                                <hr className="w-100 my-4" />
                                                <div className="d-flex justify-content-start send-request-btn">
                                                    <div className="">
                                                        {step !== 0 && (
                                                            <ButtonComponent
                                                                name="BACK"
                                                                onClick={handleBack}
                                                                variant="outline-primary"
                                                                iconBack={<Icon.ArrowLeft className="ficon me-2" size={16} />}
                                                            />
                                                        )}

                                                        <ButtonComponent
                                                            disabled={isSubmitting}
                                                            type="submit"
                                                            className={`rounded-1 ms-4 px-3 py-2 enable`}
                                                            name={isLastStep ? "SAVE DATA" : "NEXT"}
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
        </>
    )
}

export default PersonalInfo