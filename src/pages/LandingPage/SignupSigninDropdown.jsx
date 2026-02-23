import React, { useEffect, useState } from 'react'
import { countryData } from '../../utils/utils';
import { AUSTRALIA, INDIA, SINGAPORE, UK, USA } from '../../assets';
import { NavDropdown } from 'react-bootstrap';
import dropdown from "../../assets/images/icons/dropdown.png";
import Select from 'react-select';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const SignupSigninDropdown = ({ setValue, value }) => {

    const navigate = useNavigate();
    const [options, setOptions] = useState([{
        "value": "IN",
        "label": "IN",
        "flag": INDIA,
    }, {
        "value": "AU",
        "label": "AU",
        "flag": AUSTRALIA
    }, {
        "value": "GB",
        "label": "UK",
        "flag": UK
    }, {
        "value": "SG",
        "label": "SG",
        "flag": SINGAPORE
    }, {
        "value": "US",
        "label": "US",
        "flag": USA
    }])


    useEffect(() => {
        countryData(setValue, axios);
    }, [])


    useEffect(() => {
        localStorage.setItem("country_code", value?.value?.toLowerCase())
    }, [value])

    return (
        <div className="d-flex justify-content-around">
            <div className="select-country my-auto">
                <Select
                    value={value}
                    onChange={setValue}
                    options={options}
                    formatOptionLabel={country => (
                        <div className="country-option">
                            <img src={country.flag} height="20px" width="20px" className="me-1" />
                            <span>{country.label}</span>
                        </div>
                    )}
                />
            </div>

            <div className="pages flex gap-2 ms-2">
                <div className="my-auto cursor-pointer" onClick={() => navigate("/signin")}>
                    <div className="my-auto">
                        <button className="joinbtn-signin">Sign In</button>
                    </div>
                </div>
                {/* <NavDropdown
                    title={
                        <>
                            <div className="my-auto">
                                <div className="d-flex justify-content-between">
                                    <img
                                        className="my-auto ms-2"
                                        src={dropdown}
                                        height={6}
                                        alt=""
                                    />
                                    <h6 className="sign-in">Sign In</h6>&nbsp;
                                    <img
                                        className="my-auto ms-2"
                                        src={dropdown}
                                        height={6}
                                        alt=""
                                    />
                                </div>
                            </div>
                        </>
                    }
                    id="basic-nav-dropdown"
                >
                    <NavDropdown.Item
                        onClick={() => { localStorage.setItem("user_type", "candidate"); navigate("/signin/candidate") }}
                        href="#"
                        style={{ color: "#000" }}
                    >
                        Candidate
                    </NavDropdown.Item>
                    <NavDropdown.Item
                        onClick={() => { localStorage.setItem("user_type", "coach"); navigate("/signin/coach") }}
                        href="#"
                        style={{ color: "#000" }}
                    >
                        Coach
                    </NavDropdown.Item>
                    <NavDropdown.Item
                        onClick={() => { localStorage.setItem("user_type", "mentor"); navigate("/signin/mentor") }}
                        href="#"
                        style={{ color: "#000" }}
                    >
                        Mentor
                    </NavDropdown.Item>
                    <NavDropdown.Item
                        onClick={() => { localStorage.setItem("user_type", "interviewer"); navigate("/signin/interviewer") }}
                        href="#"
                        style={{ color: "#000" }}
                    >
                        Interviewer
                    </NavDropdown.Item>
                    <NavDropdown.Item
                        onClick={() => { localStorage.setItem("user_type", "recruiter"); navigate("/signin/recruiter") }}
                        href="#"
                        style={{ color: "#000" }}
                    >
                        Recruiter
                    </NavDropdown.Item>
                    <NavDropdown.Item
                        onClick={() => { localStorage.setItem("user_type", "tenant_co_ordinator"); navigate("/signin/tenant_co_ordinator") }}
                        href="#"
                        style={{ color: "#000" }}
                    >
                        Tenant Coordinator
                    </NavDropdown.Item>
                </NavDropdown> */}
                <NavDropdown
                    title={
                        <>
                            <div className="my-auto">
                                <button className="joinbtn">Signup</button>
                            </div>
                        </>
                    }
                    id="basic-nav-dropdown"
                >
                    <NavDropdown.Item
                        onClick={() => { localStorage.setItem("user_type", "candidate"); navigate("/signup/candidate") }}
                        href="#"
                        style={{ color: "#000" }}
                    >
                        Candidate
                    </NavDropdown.Item>
                    <NavDropdown.Item
                        onClick={() => { localStorage.setItem("user_type", "coach"); navigate("/signup/coach") }}
                        href="#"
                        style={{ color: "#000" }}
                    >
                        Coach
                    </NavDropdown.Item>
                    <NavDropdown.Item
                        onClick={() => { localStorage.setItem("user_type", "mentor"); navigate("/signup/mentor") }}
                        href="#"
                        style={{ color: "#000" }}
                    >
                        Mentor
                    </NavDropdown.Item>
                    <NavDropdown.Item
                        onClick={() => { localStorage.setItem("user_type", "interviewer"); navigate("/signup/interviewer") }}
                        href="#"
                        style={{ color: "#000" }}
                    >
                        Interviewer
                    </NavDropdown.Item>
                    <NavDropdown.Item
                        onClick={() => { localStorage.setItem("user_type", "recruiter"); navigate("/signup/recruiter") }}
                        href="#"
                        style={{ color: "#000" }}
                    >
                        Recruiter
                    </NavDropdown.Item>
                </NavDropdown>
            </div>
        </div>
    )
}

export default SignupSigninDropdown