import axios from 'axios';
import { ErrorMessage, Form, Formik } from "formik";
import { useEffect, useState } from 'react';
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import * as Yup from "yup";
import {
    Input,
    Loader,
    Select
} from "../../../../components";
import InputTextArea from "../../../../components/From/InputTextArea";
import { TextError } from '../../../../components/From/TextError';
import { reportedEnquiryAPI } from '../../../../services/slices/authSlice';
import { currentCountryData } from '../../../../utils/utils';
import "./index.scss";

const ContactUs = () => {

    const [code, setCode] = useState(localStorage.getItem("country_code"));
    const [initValue, setInitValue] = useState({
        name: "",
        email: "",
        mobile: "",
        subject: "",
        message: "",
    });
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading } = useSelector((state) => state.auth);
    useEffect(() => {
        if (!localStorage.getItem("country_code")) {
            currentCountryData(setCode, axios);
        }
    }, [])

    return (
        <div className='about-career-pages'>
            <div className='padding-top-responsive'>
                <div className='contact-page'>
                    {loading && <Loader />}
                    <section className="contact-header">
                        <div className="container">
                            <h1>Contact Us</h1>
                            <p>We're here to help you! Whether you have questions about our training programs, tests, project assignments, or need assistance with your account — feel free to reach out.</p>
                        </div>
                    </section>

                    <section className="contact-content">
                        <div className="container">
                            <div className="contact-container">
                                <div className="contact-info">
                                    <p>Our team is always ready to support your learning journey. Reach out through any of the following channels.</p>

                                    <div className="contact-card">
                                        <div className="contact-icon"></div>
                                        <h3>Phone Support</h3>
                                        <div className="contact-method">
                                            <strong>Phone:</strong>
                                            <a href="tel:+918433524752">+91-8433524752</a>
                                        </div>
                                    </div>

                                    <div className="contact-card">
                                        <div className="contact-icon"></div>
                                        <h3>Email Support</h3>
                                        <p>For queries related to:</p>
                                        <ul style={{ listStyleType: "none", paddingLeft: "0px", margin: "15px 0px" }}>
                                            <li>• Course content & registration</li>
                                            <li>• Payment and billing</li>
                                            <li>• Technical support</li>
                                            <li>• Feedback or complaints</li>
                                        </ul>
                                        <div className="contact-method">
                                            <strong>Email:</strong>
                                            <a href="mailto:support@mycareernext.com">mcn-support@techknowledge.io</a>
                                        </div>
                                        <p style={{ fontStyle: "italic", marginTop: "10px" }}>We typically respond within 24-48 business hours.</p>
                                    </div>

                                    <div className="contact-card">
                                        <div className="contact-icon"></div>
                                        <h3>Our Office Address</h3>
                                        <address style={{ fontStyle: "normal", color: "#666666" }}>
                                            <strong>Copieux Techknowledge Analytics Private Limited</strong><br />
                                            HD175, WeWork Management Pvt Ltd,<br />
                                            Unit 502, Tower B, Embassy 247, Vikhroli Corporate Park,<br />
                                            Vikhroli West, Mumbai- 400079, Maharashtra<br />
                                            <strong>India</strong>
                                        </address>
                                    </div>
                                </div>

                                <div className="contact-form">
                                    <h2>Send Us a Message</h2>
                                    <Formik
                                        initialValues={initValue}
                                        validationSchema={Yup.object().shape({
                                            name: Yup.string().required("Required"),
                                            email: Yup.string().email().required("Required"),
                                            mobile: Yup.string().required("Required"),
                                            subject: Yup.string().required("Required"),
                                            message: Yup.string().required("Required"),
                                        })}
                                        validateOnMount
                                        enableReinitialize
                                        onSubmit={(values, { resetForm }) => {
                                            dispatch(reportedEnquiryAPI(values)).then((res) => {
                                                resetForm();
                                                toast.success("Thank you for your message! We'll get back to you shortly.")
                                            })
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
                                                <Form noValidate onSubmit={handleSubmit} className='mt-3'>
                                                    <Input
                                                        control="input"
                                                        type="text"
                                                        name="name"
                                                        label="Full Name"
                                                        value={values.name}
                                                        onChange={handleChange}
                                                        {...props}
                                                    />
                                                    <Input
                                                        control="input"
                                                        type="email"
                                                        name="email"
                                                        label="Email"
                                                        value={values.email}
                                                        onChange={handleChange}
                                                        {...props}
                                                    />

                                                    <div className="mb-5">

                                                        <PhoneInput
                                                            country={code}
                                                            className="marginBottom"
                                                            value={values.mobile}
                                                            onChange={(e, phone) => {
                                                                setFieldValue("mobile", "+" + e);
                                                            }}
                                                        />
                                                        <ErrorMessage name={"mobile"}>
                                                            {msg => <TextError id={"mobile"}>{errors?.mobile}</TextError>}
                                                        </ErrorMessage>
                                                        {/* <ErrorMessageDisplay errorMessage={errors?.mobile} /> */}
                                                    </div>

                                                    <Select
                                                        name="subject"
                                                        label="Subject*"
                                                        values={values.subject}
                                                        options={[
                                                            { _id: 0, optValue: 'Course Information', name: "Course Information" },
                                                            { _id: 1, optValue: "Payment & Billing", name: "Payment & Billing" },
                                                            { _id: 2, optValue: "Technical Support", name: "Technical Support" },
                                                            { _id: 3, optValue: "Feedback/Suggestions", name: "Feedback/Suggestions" },
                                                            { _id: 4, optValue: "Other", name: "Other" },
                                                        ]}
                                                        onChange={handleChange}
                                                        style={{
                                                            background: formik.Select ? "lightpink" : "white",
                                                        }}
                                                        {...props}
                                                    />

                                                    <InputTextArea
                                                        control="input"
                                                        type="textarea"
                                                        name="message"
                                                        label={`Your Message*`}
                                                        value={values.message}
                                                        onChange={handleChange}
                                                        {...props}
                                                    />

                                                    <button className="btn-submit" type="submit">Submit Message</button>

                                                    <br />
                                                </Form>
                                            );
                                        }}
                                    </Formik>

                                </div>
                            </div>

                            <div className="additional-help">
                                <h2>Still Need Help?</h2>
                                <p>Connect with our support team at mcn-support@techknowledge.io </p>
                                <div className="help-links">
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}

export default ContactUs