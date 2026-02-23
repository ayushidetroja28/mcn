import React from "react";
import { Col, Row } from "react-bootstrap";
import { Input, Select } from "../../../../../components";

const Name = (props) => {
    const { values, handleChange, formik, setName } = props;

    const onChangeV = (e) => {
        handleChange(e);
        setName(e.target.value);
    }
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
                        name="firstName"
                        label="First Name*"
                        value={values.firstName}
                        onChange={(e) => onChangeV(e)}
                        {...props}
                    />
                </Col>
                <Col>
                    <Input
                        type="text"
                        name="lastName"
                        label="Last Name*"
                        value={values.lastName}
                        onChange={handleChange}
                        {...props}
                    />
                </Col>
            </Row>
        </div>
    )
}

export default Name