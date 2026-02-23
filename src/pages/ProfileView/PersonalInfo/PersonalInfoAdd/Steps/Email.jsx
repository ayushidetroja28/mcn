import axios from "axios";
import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import PhoneInput from "react-phone-input-2";
import { useSelector } from "react-redux";
import { Address, AskFeedbackGirl } from "../../../../../assets";
import { ErrorMessageDisplay, Input } from "../../../../../components";
import { currentCountryData } from "../../../../../utils/utils";
import UploadResume from "./UploadResume";

const Email = (props) => {
    const { errors, values, handleChange, setFieldValue } = props;
    const { candidateProfileData } = useSelector((state) => state.auth);
    const [country_code, setCode] = useState(candidateProfileData?.country_code || localStorage.getItem("country_code") || "in");

    useEffect(() => {
        if (!localStorage.getItem("country_code")) {
            currentCountryData(setCode, axios);
        }
    }, [])

    return (
        <>
            <Row className="new-profile-tel">
                <Col sm='12' md='6'>
                    <Input
                        type="text"
                        name="email"
                        label="Email*"
                        value={values.email}
                        onChange={handleChange}
                        {...props}
                    />
                </Col>
                <Col sm='12' md='6' style={{ paddingBottom: "40px" }}>
                    {<PhoneInput
                        id="phoneNumber"
                        countryCodeEditable={false}
                        // disableDropdown
                        name="phoneNumber"
                        country={country_code}
                        className="marginBottom"
                        value={values.phoneNumber}
                        onChange={(e, phone) => {
                            setFieldValue("phoneNumber", "+" + e);
                            localStorage.setItem("country_code", phone.countryCode)
                        }}
                    />}
                    <ErrorMessageDisplay errorMessage={errors?.phoneNumber} />
                </Col>
            </Row>

            {/* {!candidateProfileData?.first_name && <>
                <UploadResume {...props} />
            </>} */}
            {/* <UploadResume {...props} /> */}

            {/* <div className="girl-bottom" >
                <div className="fixed-bottom">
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
            </div> */}
        </>
    )
}

export default Email