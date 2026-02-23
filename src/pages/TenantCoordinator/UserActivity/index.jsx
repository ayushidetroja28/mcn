import React, { useState } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import { Breadcrumb, BreadcrumbItem } from 'reactstrap'; import './index.scss';
import LoginReportActivity from './LoginReportActivity';
import SignupCEPActivity from './SignupCEPActivity';

const UserActivity = () => {

    const [key, setKey] = useState("signup_cep");

    return (
        <div style={{ paddingTop: "50px" }}>

            <div className="pt-3 pb-1 bg-secondary bg-opacity-10 px-3">
                <h6 className="mb-0 text-primary breadcum-title">{key === "signup_cep" ? `Signup CEP Activity` : `Login Report Activity`}</h6>
                <span className="mb-0 text-secondary breadcum-subtitle">
                    <Breadcrumb>
                        <BreadcrumbItem tag="li" className="text-secondary">
                            <span className="mb-0">{'Overview'}</span>
                        </BreadcrumbItem>
                        <BreadcrumbItem tag="li" className="text-primary" active>
                            {key === "signup_cep" ? `Signup CEP Activity` : `Login Report Activity`}
                        </BreadcrumbItem>
                    </Breadcrumb>
                </span>
            </div>

            <Tabs
                defaultActiveKey="profile"
                id="justify-tab-example"
                className="mb-3 training-tabs-button-container d-flex flex-nowrap "
                variant="underline"
                activeKey={key}
                onSelect={(k) => setKey(k)}
            >
                <Tab eventKey="signup_cep" title="SIGNUP-CEP">
                    <SignupCEPActivity />
                </Tab>
                <Tab eventKey="login_report" title="LOGIN-REPORT">
                    <LoginReportActivity />
                </Tab>

            </Tabs>


        </div>
    )
}

export default UserActivity