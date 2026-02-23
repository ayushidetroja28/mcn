import React from "react";
import { Col, Row } from "react-bootstrap";
import { ErrorMessageDisplay, Input } from "../../../../../components";
import { Address, AskFeedbackGirl } from "../../../../../assets";
import PhoneInput from "react-phone-input-2";
import { useSelector } from "react-redux";

const Email = (props) => {
    const { errors, values, handleChange, setFieldValue } = props;
    const { candidateProfileData } = useSelector((state) => state.auth);
    const country_code = candidateProfileData?.country_code || localStorage.getItem("country_code") || "in";

    return (
        <>
            <Row>
                <Col>
                    <Input
                        type="text"
                        name="email"
                        label="Email*"
                        value={values.email}
                        onChange={handleChange}
                        {...props}
                    />
                </Col>
                <Col>
                    <PhoneInput
                        countryCodeEditable={false}
                        disableDropdown
                        name="phoneNumber"
                        country={country_code}
                        className="marginBottom"
                        value={values.phoneNumber}
                        onChange={(e) => setFieldValue("phoneNumber", "+" + e)}
                    />
                    <ErrorMessageDisplay errorMessage={errors?.phoneNumber} />

                    {/* <Input
                        type="number"
                        name="phoneNumber"
                        label="Phone Number"
                        value={values.phoneNumber}
                        onChange={handleChange}
                        {...props}
                    /> */}
                </Col>
            </Row>

            <Row>
                <Col md="6" sm="12">
                    <div className='pt-4 profile-add-div'>
                        <div className='step-header'>Total years of experience</div>
                        <div className='step-sub-header mt-1'>{`Please add total years of experience.`}</div>
                        <Row className="mt-5">
                            <Col sm="4">
                                <Input
                                    type="number"
                                    name="experience"
                                    label="Experience*"
                                    value={values.experience}
                                    onChange={handleChange}
                                    {...props}
                                />
                            </Col>
                        </Row>
                    </div>
                </Col>
                <Col md="6" sm="12">
                    <div className='pt-4 profile-add-div'>
                        <div className='step-header'>Required Token</div>
                        <div className='step-sub-header mt-1'>{`Please add tokens which is required for interview`}</div>
                        <Row className="mt-5">
                            <Col sm="6">
                                <Input
                                    type="number"
                                    name="tokens_required"
                                    label="Tokens Required*"
                                    value={values.tokens_required}
                                    onChange={handleChange}
                                    {...props}
                                />
                            </Col>
                        </Row>
                    </div>
                </Col>
            </Row>

            <div className="girl-bottom" >
                <div className="fixed-bottom" style={{ marginRight: `${350}px` }}>
                    <div className='position-relative'>
                        <div className='d-flex justify-content-end'>
                            <img className="me-3" src={AskFeedbackGirl} height={110} alt="" />
                        </div>
                        <div className="d-flex justify-content-end pb-2 pe-4 position-absolute pop-up">
                            <div className="rounded-2 shadow-sm bg-white d-flex flex-column px-2 py-3">
                                <div className="d-flex justify-content-center mb-1">
                                    <img className="" src={Address} height={16} alt="" />
                                </div>
                                <div className=" text-center">
                                    Your contact details will be visible only to the recruiters.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Email