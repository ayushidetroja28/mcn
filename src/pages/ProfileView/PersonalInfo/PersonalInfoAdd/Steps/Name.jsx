import React from "react";
import { Col, Row } from "react-bootstrap";
import { Input, Select } from "../../../../../components";
import ProfilePicture from "./ProfilePicture";
import Address from "./Address";
import Email from "./Email";

const Name = (props) => {
    const { values, handleChange, formik, setName } = props;

    const onChangeV = (e) => {
        handleChange(e);
        setName(e.target.value);
    }

    return (
        <div style={{ marginBottom: "0rem" }}>
            <Row>
                <Col sm='12' md='6'>
                    <Select
                        name="title"
                        label="Title"
                        values={values.title}
                        options={[
                            { _id: 0, optValue: "Mr.", name: "Mr." },
                            { _id: 1, optValue: "Mrs.", name: "Mrs." },
                            { _id: 2, optValue: "Miss.", name: "Miss." },
                        ]}
                        onChange={handleChange}
                        style={{
                            background: formik.Select ? "lightpink" : "white",
                        }}
                        {...props}
                    />
                </Col>
                <Col sm='12' md='6'>
                    <Select
                        name="gender"
                        label="Gender"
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
                <Col sm='12' md='6'>
                    <Input
                        type="text"
                        name="firstName"
                        label="First Name*"
                        value={values.firstName}
                        onChange={(e) => onChangeV(e)}
                        {...props}
                    />
                </Col>
                <Col sm='12' md='6'>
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
            <ProfilePicture {...props} />

            <div className="mt-5">
                <Email {...props} />

            </div>

            <div className="">
                <Address {...props} />

            </div>
        </div>
    )
}

export default Name