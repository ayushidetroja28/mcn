import React, { useEffect, useState } from 'react';
import { Modal, ModalBody, ModalHeader } from 'reactstrap';
import ButtonComponent from '../../../components/Button/Button';
import { Emoji } from '../../../assets';
import { useNavigate } from 'react-router';
import { resumeValidation } from '../../../validations/Validations';
import { resumeValues } from '../../../constants/InitialValues';
import { Form, Formik } from 'formik';
import { ErrorMessageDisplay, Input } from '../../../components';
import PhoneInput from 'react-phone-input-2';

const EmailFillupModal = ({ modal, submit, data }) => {
    const clickOnSubmit = (values) => {

        submit(values);
    }

    return (
        <Modal
            isOpen={modal}
            backdrop={true}
            className="modal-dialog-centered modal-md thank-you-modal"
            style={{ maxWidth: "500px" }}
        >
            {/* <div
                style={{ marginTop: "-55px" }}
                className="d-flex justify-content-center"
            >
                <img src={Emoji} height={80} width={80} alt="" />
            </div> */}
            {/* <ModalHeader>
            </ModalHeader> */}
            <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback">
                <div className='d-flex justify-content-center'>
                    <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
                        Email
                    </p>
                </div>
                <div className="text-start modal-description">
                    <span>{`Please provide your Email address`}</span>
                </div>

                <Formik
                    initialValues={{
                        email: data?.email == "null" ? "" : data?.email ? data.email : "",
                        // phone_number: data?.phone_number || "",
                    }}
                    validationSchema={resumeValidation}
                    validateOnMount
                    enableReinitialize
                    onSubmit={(values) => {
                        clickOnSubmit(values);
                    }}
                >
                    {(formik) => {
                        const { handleChange, handleSubmit, values, errors, touched, setFieldValue } =
                            formik;

                        const props = {
                            values,
                            errors,
                            touched,
                        };

                        return (
                            <Form noValidate onSubmit={handleSubmit} className='mt-5 resume'>
                                <Input
                                    control="input"
                                    type="email"
                                    name="email"
                                    label="Email"
                                    value={values.email}
                                    onChange={handleChange}
                                    {...props}
                                />

                                {/* <div className="mb-5">
                                    <PhoneInput
                                        style={{ width: "436px" }}
                                        countryCodeEditable={false}
                                        disableDropdown
                                        country={localStorage.getItem("country_code")}
                                        className="marginBottom"
                                        value={values.phone_number}
                                        onChange={(e) => setFieldValue("phone_number", "+" + e)}
                                    />
                                    <ErrorMessageDisplay errorMessage={errors?.phone_number} />
                                </div> */}


                                <ButtonComponent
                                    className="auth-submit-btn"
                                    type="submit"
                                    name="Submit"
                                    size="lg"
                                    btnWidth="100%"
                                />
                            </Form>
                        );
                    }}
                </Formik>

                {/* <div style={{ marginTop: "10px" }} className="other-input">
                    <input type='email' placeholder="Email" key="random1" name="displayName" className="other-resume-input  mt-2" defaultValue={data?.email || ""} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div style={{ marginTop: "10px" }} className="other-input">
                    <input type='number' placeholder="Phone number" key="random1" name="displayName" className="other-resume-input  mt-2" defaultValue={data?.phone_number || ""} onChange={(e) => setPhone(e.target.value)} />
                </div>

                <div className="mt-4 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        disabled={!email && !phone}
                        className="confirm-btn ms-2"
                        name={"Submit"}
                        onClick={() => clickOnSubmit()}
                    />
                </div> */}

            </ModalBody >
        </Modal >
    )
}

export default EmailFillupModal