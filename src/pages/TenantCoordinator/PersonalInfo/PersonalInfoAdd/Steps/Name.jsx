import React from "react";
import { Col, Row } from "react-bootstrap";
import { ErrorMessageDisplay, Input, Select } from "../../../../../components";
import PhoneInput from "react-phone-input-2";

const Name = (props) => {
    const { values, handleChange, formik, setFieldValue, errors } = props;
    const country_code = localStorage.getItem("country_code") || "in";
    console.log("-----country_code------", country_code);

    return (
        <div>
            <Row>
                <Col>
                    <Select
                        name="title"
                        label="Title*"
                        values={values.title}
                        options={[
                            { _id: 0, optValue: '"Mr"', name: "Mr." },
                            { _id: 1, optValue: "Mrs", name: "Mrs." },
                            { _id: 2, optValue: "Ms", name: "Ms." },
                        ]}
                        onChange={handleChange}
                        style={{
                            background: formik.Select ? "lightpink" : "white",
                        }}
                        {...props}
                    />
                </Col>
                <Col>
                    <Select
                        name="gender"
                        label="Gender*"
                        values={values.gender}
                        options={[
                            { _id: 0, optValue: '"male"', name: "Male" },
                            { _id: 1, optValue: "female", name: "Female" },
                            { _id: 2, optValue: "other", name: "Other" },
                        ]}
                        onChange={handleChange}
                        style={{
                            background: formik.Select ? "lightpink" : "white",
                        }}
                        {...props}
                    />
                </Col>
            </Row>
            <Row>
                <Col>
                    <Input
                        type="text"
                        name="first_name"
                        label="First Name*"
                        value={values.first_name}
                        onChange={handleChange}
                        {...props}
                    />
                </Col>
                <Col>
                    <Input
                        type="text"
                        name="last_name"
                        label="Last Name*"
                        value={values.last_name}
                        onChange={handleChange}
                        {...props}
                    />
                </Col>
            </Row>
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
                        // disableDropdown
                        name="mobile"
                        country={country_code}
                        className="marginBottom"
                        value={values.mobile}
                        onChange={(e) => setFieldValue("mobile", "+" + e)}
                    />
                    <ErrorMessageDisplay errorMessage={errors?.mobile} />

                </Col>
            </Row>
        </div>
    )
}

export default Name