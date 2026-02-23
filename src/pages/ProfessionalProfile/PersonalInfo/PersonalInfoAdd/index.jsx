import { Form, Formik } from 'formik'
import React, { useState } from 'react'
import * as Icon from "react-feather"
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { CoinCounter } from "../../../../assets"
import { ButtonComponent } from '../../../../components'
import { navPaths } from '../../../../constants/paths'
import { postProfessionalProfileAPI } from '../../../../services/slices/professionalSlice'
import { imageUploadApi } from '../../../../services/slices/profileSlice'
import { fileToUriCandidate } from '../../../../utils/utils'
import { professionalProfileValidation } from '../../../../validations/Validations'
import Email from './Steps/Email'
import Name from './Steps/Name'
import ProfilePicture from './Steps/ProfilePicture'
import './index.scss'


const PersonalInfo = ({ values }) => {
    const [step, setStep] = useState(0);
    const [name, setName] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const stepArray = [{ "header": "Personal Info", "sub_header": "Filling your personal details will make your profile more discoverable." },
    {
        "header": "Upload your picture", "sub_header": `Alright ${name || values.firstName || "username"
            }, let's put a face to the name, Please upload only png, jpg or jpeg file.`
    },
    { "header": "Your contact details", "sub_header": "Please ensure your contact information is up to date so we can reach out to you directly." }
    ]
    const currentValidationSchema = professionalProfileValidation[step];
    const isLastStep = step === stepArray.length - 1;


    async function submitForm(values, actions) {
        let url = "";
        const payload = {
            personal_details: {
                title: values.title,
                first_name: values.firstName,
                last_name: values.lastName,
                sex: values.gender,
                email: values.email,
                mobile: values.phoneNumber,
                profile_photo: "",
                total_experience: values.experience,
                tokens_required: values.tokens_required,
            }
        };

        if (typeof values.profilePic === "object") {
            const newImagesPromises = [];
            newImagesPromises.push(fileToUriCandidate(values?.profilePic, "interviewer-profile", String(localStorage.getItem("user_id"))))

            const newImages = await Promise.all(newImagesPromises)

            if (newImages) {
                dispatch(imageUploadApi({ "uploads": newImages })).then((res) => {
                    if (res.status === 200) {
                        const images = res.data.payload;
                        payload.personal_details.profile_photo = images[0];
                        dispatch(postProfessionalProfileAPI(payload)).then((res) => res?.status === 200 && navigate(navPaths.PROFESSIONAL_TECHNICAL_SKILLS_MAIN))
                        actions.setSubmitting(false);
                    }
                })
            }
        } else {
            payload.personal_details.profile_photo = values.profilePic;
            dispatch(postProfessionalProfileAPI(payload)).then((res) => res?.status === 200 && navigate(navPaths.PROFESSIONAL_TECHNICAL_SKILLS_MAIN))
            actions.setSubmitting(false);

        }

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
            case 1:
                return <ProfilePicture {...props} />;
            case 2:
                return <Email {...props} />;
        }
    };


    return (
        <>
            <div className='pt-4 px-4 profile-add-div'>
                <div className='step-text'>STEP {step + 1}/3</div>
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