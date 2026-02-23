import React, { useEffect, useState } from 'react'
import Accordion from "react-bootstrap/Accordion";
import MatchCandidateFilterItem from './MatchCandidateFilterItem';
import './index.scss';
import { useDispatch } from 'react-redux';
import { degreeAPI } from '../../../services/slices/authSlice';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { ButtonComponent } from '../../../components';
import { setMatchCandidateFilter } from '../../../services/slices/jobSlice';
import { getAllSkillAPI } from '../../../services/slices/profileSlice';

const MatchCandidateFilter = () => {
    const token = localStorage.getItem("token");
    const headers = {
        headers: { Authorization: `Bearer ${token}` },
    };
    const { getAllSkillData } = useSelector((state) => state?.profile);

    const dispatch = useDispatch();
    const jobTypeList = [{ key: "Hybrid", value: "hybrid" }, { key: "Remote", value: "remote" }, { key: "On-site", value: "on-site" }];
    const [jobType, setJobType] = useState([]);

    const locationList = [{ key: "Mumbai", value: "Mumbai" }, { key: "Pune", value: "Pune" }, { key: "Ahmedabad", value: "Ahmedabad" }, { key: "Surat", value: "Surat" }, { key: "Bangalore", value: "Bangalore" }, { key: "Hyderabad", value: "Hyderabad" }, { key: "Chennai", value: "Chennai" }, { key: "Noida", value: "Noida" }, { key: "Delhi", value: "Delhi" }];
    const [locationType, setLocationType] = useState([]);

    const experienceList = [{ key: "0-1 year", value: [0, 1] }, { key: "1-2 year", value: [1, 2] }, { key: "2-3 year", value: [2, 3] }, { key: "3-4 year", value: [3, 4] }, { key: "4-5 year", value: [4, 5] }, { key: "5-6 year", value: [5, 6] }, { key: "6-7 year", value: [6, 7] }, { key: "7-8 year", value: [7, 8] }, { key: "8-9 year", value: [8, 9] }, { key: "9-10 year", value: [9, 10] }, { key: "10+ year", value: [10, 15] }];
    const [experienceType, setExperienceType] = useState([]);

    const jobTrackStatusList = [{ key: "Interest Sent", value: "Interest Sent" }, { key: "Interest Accepted", value: "Interest Accepted" }, { key: "Interest Declined", value: "Interest Declined" }, { key: "Interview Scheduled", value: "Interview Scheduled" }, { key: "Interview Done", value: "Interview Done" }, { key: "Interview Selected", value: "Interview Selected" }, { key: "Interview Rejected", value: "Interview Rejected" }];
    const [jobTrackStatusType, setJobTrackStatusType] = useState([]);

    const [educationList, setEducationList] = useState([]);
    const [educationType, setEducationType] = useState([]);

    const [mainSkillList, setMainSkillList] = useState([]);
    const [mainSkillType, setMainSkiilType] = useState([]);
    const [mainSubSkillList, setMainSubSkillList] = useState([]);
    const [mainSubSkillType, setMainSubSkiilType] = useState([]);
    const [mainSubSubSkillList, setMainSubSubSkillList] = useState([]);
    const [mainSubSubSkillType, setMainSubSubSkiilType] = useState([]);

    const onChecked = (e, value, type) => {
        let a = type === 'job_type' ? [...jobType] : type === 'education_type' ? [...educationType] : type === 'location_type' ? [...locationType] : type === 'experience_type' ? [] : type === 'job_track_status_type' ? [...jobTrackStatusType] : type === 'skills' ? [...mainSkillType] : [];
        if (e === true) {
            a.push(value)
        } else {
            a.splice(a.findIndex((data) => data === value), 1);
        }
        if (type === 'job_type') {
            setJobType(a)
        } else if (type === 'education_type') {
            setEducationType(a)
        } else if (type === 'location_type') {
            setLocationType(a)
        } else if (type === 'experience_type') {
            setExperienceType(a)
        } else if (type === 'job_track_status_type') {
            setJobTrackStatusType(a)
        } else if (type === 'skills') {
            setMainSkiilType(a)
        }
    }

    const { degreeData } = useSelector((state) => state.auth);

    useEffect(() => {
        if (degreeData?.length > 0) {
            let degree = [];
            degreeData?.map((item, index) => {
                degree.push({ key: item?.name, value: item?.name })
            })
            setEducationList(degree);
        }
    }, [degreeData])

    useEffect(() => {
        if (getAllSkillData?.length > 0) {
            let a = [];
            getAllSkillData?.map((item) => {
                a.push({ key: item?.name, value: item?.id })
            })
            setMainSkillList(a);
        }
    }, [getAllSkillData])

    useEffect(() => {
        dispatch(getAllSkillAPI());
        dispatch(degreeAPI({ name: "" }));
    }, [])

    const onClickSubmit = () => {
        let payload = { 'skills': [] };
        if (jobType?.length > 0) {
            payload.job_type_preference = jobType;
        }
        if (educationType?.length > 0) {
            payload.education = educationType;
        }
        if (locationType?.length > 0) {
            payload.location = locationType;
        }
        if (jobTrackStatusType?.length > 0) {
            payload.job_tracking_status = jobTrackStatusType;
        }
        if (experienceType?.length > 0) {
            payload.min_experience = experienceType?.[0]?.[0];
            payload.max_experience = experienceType?.[0]?.[1];
        }
        if (mainSkillType?.length > 0) {
            payload.skills = mainSkillType;
        }
        dispatch(setMatchCandidateFilter(payload));
    }
    return (
        <div className='match-candidate-filter' style={{ fontSize: "14px" }}>
            <hr className='my-3' />
            <div className="overflow-y-scroll px-3" style={{ height: "410px" }}>

                <Accordion>
                    <Accordion.Item eventKey={`${0}`} key={0}>
                        <Accordion.Header>
                            <p className="my-auto text-2c">{'Job Type Preference'}</p>
                        </Accordion.Header>
                        <Accordion.Body>
                            {(jobTypeList || []).map((data, i) =>
                                <MatchCandidateFilterItem
                                    item={data}
                                    key={i}
                                    index={i}
                                    onChecked={(e) => {
                                        onChecked(e, data.value, "job_type");
                                    }}
                                />)}
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
                <div className='my-1' />
                <Accordion>
                    <Accordion.Item eventKey={`${1}`} key={1}>
                        <Accordion.Header>
                            <p className="my-auto text-2c">{'Education'}</p>
                        </Accordion.Header>
                        <Accordion.Body>
                            {(educationList || []).map((data, i) =>
                                <MatchCandidateFilterItem
                                    item={data}
                                    key={i}
                                    index={i}
                                    onChecked={(e) => {
                                        onChecked(e, data.value, "education_type");
                                    }}
                                />)}
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
                <div className='my-1' />
                <Accordion>
                    <Accordion.Item eventKey={`${2}`} key={2}>
                        <Accordion.Header>
                            <p className="my-auto text-2c">{'Location'}</p>
                        </Accordion.Header>
                        <Accordion.Body>
                            {(locationList || []).map((data, i) =>
                                <MatchCandidateFilterItem
                                    item={data}
                                    key={i}
                                    index={i}
                                    onChecked={(e) => {
                                        onChecked(e, data.value, "location_type");
                                    }}
                                />)}
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
                <div className='my-1' />
                <Accordion>
                    <Accordion.Item eventKey={`${3}`} key={3}>
                        <Accordion.Header>
                            <p className="my-auto text-2c">{'Experience'}</p>
                        </Accordion.Header>
                        <Accordion.Body>
                            {(experienceList || []).map((data, i) =>
                                <MatchCandidateFilterItem
                                    item={data}
                                    key={i}
                                    index={i}
                                    onChecked={(e) => {
                                        onChecked(e, data.value, "experience_type");
                                    }}
                                />)}
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
                <div className='my-1' />
                <Accordion>
                    <Accordion.Item eventKey={`${3}`} key={3}>
                        <Accordion.Header>
                            <p className="my-auto text-2c">{'Job Track Status'}</p>
                        </Accordion.Header>
                        <Accordion.Body>
                            {(jobTrackStatusList || []).map((data, i) =>
                                <MatchCandidateFilterItem
                                    item={data}
                                    key={i}
                                    index={i}
                                    onChecked={(e) => {
                                        onChecked(e, data.value, "job_track_status_type");
                                    }}
                                />)}
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
                <div className='my-1' />
                <Accordion>
                    <Accordion.Item eventKey={`${3}`} key={3}>
                        <Accordion.Header>
                            <p className="my-auto text-2c">{'Skill'}</p>
                        </Accordion.Header>
                        <Accordion.Body>

                            {(mainSkillList || []).map((data, i) =>
                                <MatchCandidateFilterItem
                                    item={data}
                                    key={i}
                                    index={i}
                                    onChecked={(e) => {
                                        onChecked(e, data.value, "skills");
                                    }}
                                />)}
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
            </div>
            <div className='d-flex justify-content-center align-items-center mt-1'>
                <ButtonComponent
                    id="token_credit_btn"
                    className="button-hurray"
                    name="APPLY FILTER"
                    onClick={() => { onClickSubmit() }}
                />
            </div>
        </div>
    )
}

export default MatchCandidateFilter